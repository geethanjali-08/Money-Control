import django.utils.timezone as timezone
from datetime import timedelta
from django.shortcuts import get_object_or_404
from django.core.cache import cache
# from pytz import timezone
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status,permissions
from .models import Stock,Index,News,UserWatchlist,IndicesModel,SensexModel,StockPrice,PortfolioModel,PortfolioDetails,StockDataModel
from .serializers import StockSerializer,IndexSerializer,NewsSerializer,UserWatchlistSerializer,IndicesModelSerializer,SensexModelSerializer,StockPriceModelSerializer,PortfolioDetailSerializer,StockPriceHistroySerializer
from rest_framework.exceptions import NotFound
from rest_framework import generics, permissions

from rest_framework.permissions import IsAuthenticated
from .utils import encrypt_with_public_key


from tensorflow.keras.models import load_model
from sklearn.preprocessing import MinMaxScaler
import numpy as np
import os






class MarketMoversView(APIView):
    """
    Returns top gainers, top losers, and most active stocks with latest price info.
    """
    def get(self, request):

        stocks = Stock.objects.filter(prices__isnull=False).distinct()

        gainers = [
            s for s in stocks if s.prices.first().change > 0
        ]
        gainers = sorted(gainers, key=lambda s: s.prices.first().change, reverse=True)[:10]

        losers = [
            s for s in stocks if s.prices.first().change < 0
        ]
        losers = sorted(losers, key=lambda s: s.prices.first().change)[:10]

        active = sorted(stocks, key=lambda s: s.prices.first().volume, reverse=True)[:10]

        data = {
            "gainers": StockSerializer(gainers, many=True).data,
            "losers": StockSerializer(losers, many=True).data,
            "active": StockSerializer(active, many=True).data
        }

        return Response(data, status=status.HTTP_200_OK)
    

class IndicesView(APIView):
    """
    Returns current Indian and Global indices with latest values
    """
    def get(self, request):
        indices = Index.objects.filter(prices__isnull=False).distinct()
        indian = [i for i in indices if i.type == "indian"]
        global_ = [i for i in indices if i.type == "global"]

        data = {
            "indian": IndexSerializer(indian, many=True).data,
            "global": IndexSerializer(global_, many=True).data
        }

        return Response(data, status=status.HTTP_200_OK)
    
class NewsListView(APIView):
    """
    Returns a list of latest news articles
    """
    def get(self, request):
        news_qs = News.objects.all()[:10] 
        serializer = NewsSerializer(news_qs, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)
    
class UserWatchlistView(APIView):
    """
    Fetch, add, or remove user's personalized watchlist.
    Requires JWT authentication.
    """
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user
        watchlist = UserWatchlist.objects.filter(user=user)
        output=[]
        for i in watchlist:
            stockPrice=StockPrice.objects.filter(stock=i.stock).first()
            stock_data=StockPriceModelSerializer(stockPrice).data
            output.append(stock_data)
        return Response(output, status=status.HTTP_200_OK)

    def post(self, request):
        user = request.user
        ticker = request.data.get("ticker")

        if not ticker:
            return Response({"error": "Ticker symbol required."}, status=status.HTTP_400_BAD_REQUEST)

        try:
            stock = Stock.objects.get(ticker=ticker.upper())
        except Stock.DoesNotExist:
            return Response({"error": "Stock not found."}, status=status.HTTP_404_NOT_FOUND)

        watchlist_item, created = UserWatchlist.objects.get_or_create(user=user, stock=stock)
        if not created:
            return Response({"message": "Stock already in watchlist."}, status=status.HTTP_200_OK)

        return Response({"message": "Stock added to watchlist."}, status=status.HTTP_201_CREATED)

    def delete(self, request):
        user = request.user
        ticker = request.data.get("ticker")

        if not ticker:
            return Response({"error": "Ticker symbol required."}, status=status.HTTP_400_BAD_REQUEST)

        try:
            stock = Stock.objects.get(ticker=ticker.upper())
            deleted, _ = UserWatchlist.objects.filter(user=user, stock=stock).delete()
            if deleted:
                return Response({"message": "Removed from watchlist."}, status=status.HTTP_200_OK)
            else:
                return Response({"error": "Stock not in your watchlist."}, status=status.HTTP_404_NOT_FOUND)
        except Stock.DoesNotExist:
            return Response({"error": "Stock not found."}, status=status.HTTP_404_NOT_FOUND)

class IndiaIndicesView(APIView):

    def get(self, request):
        indices = IndicesModel.objects.filter(type="indian").distinct()
        serializer= IndicesModelSerializer(indices, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

class GlobalIndicesView(APIView):
    
    def get(self, request):
        indices = IndicesModel.objects.filter(type="global").distinct()
        serializer= IndicesModelSerializer(indices, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

class SensexOverviewView(APIView):
  
    def get(self, request):
        # Placeholder intraday data
        sensexqs=SensexModel.objects.all()
        serializer=SensexModelSerializer(sensexqs,many=True)
        return Response(serializer.data,status=status.HTTP_200_OK)

class StockListView(APIView):
    def get(self, request):
        stocks = Stock.objects.all()
        output=[]
        for i in stocks:
            stockPrice=StockPrice.objects.filter(stock=i).first()
            stock_data=StockPriceModelSerializer(stockPrice).data
            output.append(stock_data)
        print(output[0])
        return Response(output, status=status.HTTP_200_OK)

class StockDetailView(APIView):
    def get(self, request, id=None):
        try:
            stock = Stock.objects.get(id=id)
        except Stock.DoesNotExist:
            return Response({"error": "Stock not found."}, status=status.HTTP_404_NOT_FOUND)

        stockPrice=StockPrice.objects.filter(stock=stock).first()
        stock_data=StockPriceModelSerializer(stockPrice).data
        return Response(stock_data, status=status.HTTP_200_OK)

class StockInDetailView(APIView):
    """
    Retrieve detailed information for a single stock,
    including latest price, fundamentals, chart data, and news.
    """

    def get(self, request, id=None):
        stock = get_object_or_404(Stock, id=id)
        stock_data = StockSerializer(stock).data

        # --- Recent prices for chart (last 90 days) ---
        ninety_days_ago = timezone.now() - timedelta(days=90)
        prices_qs = stock.prices.filter(created_at__gte=ninety_days_ago).order_by('created_at')
        
        # Aggregate into weekly OHLC
        chart_data = []
        if prices_qs.exists():
            prices_list = list(prices_qs)
            for i in range(0, len(prices_list), 7):
                week_prices = prices_list[i:i+7]
                times = [p.created_at.date() for p in week_prices]
                chart_data.append({
                    "time": str(times[-1]),  # last day of chunk
                    "open": week_prices[0].price,
                    "high": max(p.price for p in week_prices),
                    "low": min(p.price for p in week_prices),
                    "close": week_prices[-1].price,
                    "volume": sum(p.volume for p in week_prices)
                })

        # --- Recent news (last 30 days) ---
        thirty_days_ago = timezone.now() - timedelta(days=30)
        news_qs = News.objects.filter(publishedAt__gte=thirty_days_ago).order_by('-publishedAt')[:10]
        news_data = NewsSerializer(news_qs, many=True).data

        response_data = {
            "stock": stock_data,
            "chartData": chart_data,
            "fundamentals": {
                "peRatio": stock.pe_ratio,
                "eps": stock.eps,
                "marketCap": stock.calculated_market_cap,
                "dividendYield": stock.dividend_yield,
                "sector": stock.sector,
                "exchange": stock.exchange
            },
            "news": news_data
        }

        return Response(response_data, status=status.HTTP_200_OK)


class AllNewsView(APIView):

    def get(self, request):
        news_qs = News.objects.all() 
        serializer = NewsSerializer(news_qs, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)
    
class AllWatchlistView(APIView):
    # authentication_classes = [DeviceSignatureAuthentication]
    # permission_classes = [permissions.IsAuthenticated]


    def get(self, request):
        user = request.user
        watchlist = UserWatchlist.objects.filter(user=user)
        output=[]
        public_key=cache.get(user.username)
        print("______>",public_key)
        for i in watchlist:
            dictionary={}
            dictionary["id"]=i.id
            dictionary["name"]=encrypt_with_public_key(public_key, i.stock.name)
            dictionary["price"]=encrypt_with_public_key(public_key, str(i.stock.latest_price))
            dictionary["change"]=i.stock.change
            stock_histroy=i.stock.prices.all().order_by('-created_at')[:5]
            histroy=[]
            for j in stock_histroy:
                histroy.append(j.price)
            dictionary["history"]=histroy[::-1]
            dictionary["favorite"]=i.favorite
            output.append(dictionary)
        return Response(output, status=status.HTTP_200_OK)


class RemoveWatchListItemView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def delete(self, request, id=None):
        user = request.user
        try:
            watchlist_item = UserWatchlist.objects.get(user=user, id=id)
            watchlist_item.delete()
            return Response({"message": "Removed from watchlist."}, status=status.HTTP_200_OK)
        except UserWatchlist.DoesNotExist:
            return Response({"error": "Watchlist item not found."}, status=status.HTTP_404_NOT_FOUND)

class addWatchListItemView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, id=None):
        user = request.user
        try:
            stock = StockPrice.objects.get(id=id).stock
            watchlist_item, created = UserWatchlist.objects.get_or_create(user=user, stock=stock)
            if not created:
                return Response({"message": "Stock already in watchlist."}, status=status.HTTP_200_OK)
            return Response({"message": "Stock added to watchlist."}, status=status.HTTP_201_CREATED)
        except StockPrice.DoesNotExist:
            return Response({"error": "Stock not found."}, status=status.HTTP_404_NOT_FOUND)

class ToggleFavoriteView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def patch(self, request, id=None):
        user = request.user
        try:
            watchlist_item = UserWatchlist.objects.get(user=user, id=id)
            watchlist_item.favorite = not watchlist_item.favorite
            watchlist_item.save()
            return Response({"message": "Toggled favorite status.", "favorite": watchlist_item.favorite}, status=status.HTTP_200_OK)
        except UserWatchlist.DoesNotExist:
            return Response({"error": "Watchlist item not found."}, status=status.HTTP_404_NOT_FOUND)


class AddStockToProtfolioView(APIView):
    permission_classes = [permissions.IsAuthenticated]


    def buy_stock(portfolio, price, quantity):
        total_cost = price * quantity

        if portfolio.cashBalance < total_cost:
            return Response({"error": "Not enough cash balance to buy this stock."}, status=status.HTTP_400_BAD_REQUEST)

        portfolio.cashBalance -= total_cost
        portfolio.invested += total_cost
        portfolio.save()

    def post(self, request,id=None):
        user = request.user
        data = request.data
        print("++++++++++++++=====++++",id)
        if data.get("quantity") is None or data.get("quantity")<=0:
            return Response({"error": "Quantity must be a positive number."}, status=status.HTTP_400_BAD_REQUEST)
        try:
            print("QUANTITY:",data.get("quantity"))
            stockPrice=StockPrice.objects.get(id=id)
            PortfolioModel(
                user=user,
                stock=stockPrice.stock,
                quantity=data.get("quantity"),
                price_bought=stockPrice.price,
            ).save()
            portfolio_details = PortfolioDetails.objects.get_or_create(user=user,portfolio=user.portfolio.first())
            self.buy_stock(portfolio_details.first(), stockPrice.price, data.get("quantity"))
            return Response({"message": "Stock added to portfolio."}, status=status.HTTP_201_CREATED)
        except Stock.DoesNotExist:
            return Response({"error": "Stock not found."}, status=status.HTTP_404_NOT_FOUND)
        except StockPrice.DoesNotExist:
            return Response({"error": "Stock price not found."}, status=status.HTTP_404_NOT_FOUND)

class UserPortfolioView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        print("______________________#############################")
        user = request.user
        public_key=cache.get(user.username)
        print("@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@")
        portfolio = PortfolioModel.objects.filter(user=user)
        print("----------------------------------")
        output=[]
        for i in portfolio:
            dictionary={}
            dictionary["id"]=i.id
            dictionary["stock"]=encrypt_with_public_key(public_key,i.stock.name)
            dictionary["quantity"]=encrypt_with_public_key(public_key,str(i.quantity))
            dictionary["priceBought"]=encrypt_with_public_key(public_key,str(i.price_bought))
            stockPrice=StockPrice.objects.filter(stock=i.stock).order_by('-created_at').first()
            dictionary["currentPrice"]=encrypt_with_public_key(public_key,str(stockPrice.price))
            dictionary["value"]=encrypt_with_public_key(public_key,str(i.quantity*stockPrice.price))
            dictionary["change"]=encrypt_with_public_key(public_key,str(stockPrice.change))
            stock_histroy=i.stock.prices.all().order_by('-created_at')[:5]
            histroy=[]
            for j in stock_histroy:
                histroy.append(j.price)
            dictionary["history"]=histroy[::-1]
            output.append(dictionary)
        return Response(output, status=status.HTTP_200_OK)


class SellPortfolioItemView(APIView):

    permission_classes = [permissions.IsAuthenticated]


    def sell_stock(self,portfolio_detail, portfolio, sell_price):

        quantity = portfolio.quantity
        
        avg_buy_price = portfolio.price_bought

        total_sale = sell_price * quantity
        profit_loss = (sell_price - avg_buy_price) * quantity

        portfolio_detail.cashBalance += total_sale
        invested=avg_buy_price * quantity
        if (portfolio_detail.invested-invested<0):
            portfolio_detail.invested =0 
        else:
            portfolio_detail.invested -= invested
        portfolio_detail.profitLoss += profit_loss

        portfolio_detail.save()

    def delete(self, request, id=None):
        user=request.user
        try:
            portfolio_item = PortfolioModel.objects.get(id=id, user=request.user)
        except PortfolioModel.DoesNotExist:
            return Response(
                {"error": "Portfolio item not found or unauthorized."},
                status=status.HTTP_404_NOT_FOUND
            )
        try:
            portfolio_detail = PortfolioDetails.objects.get(user=user)
        except PortfolioDetails.DoesNotExist:
            return Response(
                {"error": "Portfolio details not found."},
                status=status.HTTP_404_NOT_FOUND
            )
        #current price of stock
        stockPrice = StockPrice.objects.filter(stock=portfolio_item.stock).order_by('-created_at').first()
        if not stockPrice:
            return Response(
                {"error": "Stock price not found."},
                status=status.HTTP_404_NOT_FOUND
            )
        self.sell_stock(portfolio_detail, portfolio_item, stockPrice.price)
        portfolio_item.delete()
        return Response(
            {"message": "Stock removed from portfolio successfully."},
            status=status.HTTP_204_NO_CONTENT
        )
    

class PortfolioDetailView(APIView):
    permission_classes=[permissions.IsAuthenticated]
    def get(self,request):
        user=request.user
        public_key=cache.get(user.username)
        portfoliodetail=PortfolioDetails.objects.filter(user=user).first()
        
       
        if not portfoliodetail:
            return Response({"error":"portfolio not found"},status.HTTP_404_NOT_FOUND)
        serializer=PortfolioDetailSerializer(portfoliodetail)
        return Response(serializer.data,status.HTTP_200_OK)
    

class StockAnalysisView(APIView):
    def get(self,request,id=None):
        print("++++++++++++++++++",id)
        stock = StockPrice.objects.filter(id=id).first()
        if not stock:
            print("``````````~~~~~~~~~~~~~~~~~`")
            return Response({"error": "Stock not found."}, status=status.HTTP_404_NOT_FOUND)
        print("{{{{{{{{{{{{{{ana}}}}}}}}}}}}}}",stock.stock)
        stockPrice =StockPrice.objects.filter(stock=stock.stock).order_by('-date').first()

        print("++++++____=========>", stockPrice)


        if not stockPrice:
            return Response({"error": "Stock price not found."}, status=status.HTTP_404_NOT_FOUND)
        # Placeholder analysis data
        analysis_data = {}
        analysis_data["name"]=stockPrice.stock.name
        analysis_data["symbol"]=stockPrice.stock.ticker
        
        if stockPrice:
            analysis_data["price"]=stockPrice.price
            analysis_data["change"]=stockPrice.change
            analysis_data["changePercent"]=round((stockPrice.change/ (stockPrice.price - stockPrice.change))*100, 2)
            analysis_data["volume"]=stockPrice.volume
            analysis_data["open"]=stockPrice.open
            analysis_data["close"]=stockPrice.close
            analysis_data["high"]=stockPrice.high
            analysis_data["low"] = stockPrice.low
            analysis_data["previousClose"] = stockPrice.previous_close
            stockPrice_52_week=stockPrice.stock.prices.filter(created_at__gte=timezone.now()-timedelta(days=365))
            if stockPrice_52_week.exists():
                prices_52_week=[]
                for i in stockPrice_52_week:
                    prices_52_week.append(i.price)
                analysis_data["week52High"]=max(prices_52_week)
                analysis_data["week52Low"]=min(prices_52_week)
                analysis_data["avgVolume"]=sum(p.volume for p in stockPrice_52_week)//len(prices_52_week)
            else:
                analysis_data["week52High"]=stockPrice.price
                analysis_data["week52Low"]=stockPrice.price
                analysis_data["avgVolume"]=stockPrice.volume
            return Response(analysis_data, status=status.HTTP_200_OK)
        else:
           return Response({"error": "Stock price not found."}, status=status.HTTP_404_NOT_FOUND)
        return Response(analysis_data, status=status.HTTP_200_OK)
    


class StockFundamentalsView(APIView):
    def get(self, request, id=None):
        try:
            stock = StockPrice.objects.filter(id=id).first().stock
            
        except Stock.DoesNotExist:
            return Response({"error": "Stock not found."}, status=status.HTTP_404_NOT_FOUND)

        fundamentals = {
            "peRatio": stock.pe_ratio,
            "marketCap": stock.calculated_market_cap,
            "eps": stock.eps,
            "dividendYield": stock.dividend_yield,
            "sector": stock.sector,
            "exchange": stock.exchange
        }

        return Response(fundamentals, status=status.HTTP_200_OK)

class StockPriceHistoryView(APIView):
    def get(self, request, id=None):
        try:
            stock = StockPrice.objects.filter(id=id).first().stock
        except StockPrice.DoesNotExist:
            return Response({"error": "Stock not found."}, status=status.HTTP_404_NOT_FOUND)

        # Fetch price history for the last 365 days
        one_year_ago = timezone.now() - timedelta(days=365)
        prices_qs = stock.prices.filter(date__gte=one_year_ago).order_by('date')

        price_history = StockPriceHistroySerializer(prices_qs, many=True).data
        print(stock.name)
        

        return Response(price_history, status=status.HTTP_200_OK)
    

class PredictNextDayAPIView(APIView):

    def get(self, request, id=None):
        try:
            stock = StockPrice.objects.filter(id=id).first().stock
            stock_model = StockDataModel.objects.get(stock=stock)

            last_60_days = stock_model.last_60_days_data  
            last_60_days = np.array(last_60_days).reshape(-1, 1)

            scaler = MinMaxScaler(feature_range=(0, 1))
            scaled_data = scaler.fit_transform(last_60_days)


            X_input = scaled_data.reshape(1, scaled_data.shape[0], 1)

            print("___>",stock_model.dl_model_path)
            if not os.path.exists(stock_model.dl_model_path):
                return Response({"error": "DL model file not found."}, status=status.HTTP_404_NOT_FOUND)

            model = load_model(stock_model.dl_model_path)

            scaled_pred = model.predict(X_input)
            next_day_price = scaler.inverse_transform(scaled_pred)

            return Response({
                "stock": stock_model.stock.ticker,
                "predicted_next_day_price": float(next_day_price[0][0])
            })
        
        except StockPrice.DoesNotExist:
            return Response({"error": "Stock not found."}, status=status.HTTP_404_NOT_FOUND)
        
        except StockDataModel.DoesNotExist:
            return Response({"error": "Stock model not found."}, status=status.HTTP_404_NOT_FOUND)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)