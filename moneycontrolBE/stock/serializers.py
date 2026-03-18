from rest_framework import serializers
from .models import Stock, StockPrice, Index, IndexPrice, News,UserWatchlist, IndicesModel, SensexModel,PortfolioModel,PortfolioDetails



class StockPriceSerializer(serializers.ModelSerializer):
    class Meta:
        model = StockPrice
        fields = ['price', 'change', 'volume', 'created_at']



class StockSerializer(serializers.ModelSerializer):
    latest_price = serializers.SerializerMethodField()

    class Meta:
        model = Stock
        fields = [
            'ticker', 'name', 'latest_price', 'market_cap',
            'shares_outstanding', 'eps', 'dividend_per_share',
            'sector', 'exchange', 'pe_ratio', 'calculated_market_cap',
            'dividend_yield'
        ]

    def get_latest_price(self, obj):
        latest = obj.prices.order_by('-created_at').first()
        if latest:
            return {
                "price": latest.price,
                "change": latest.change,
                "volume": latest.volume,
                "updated_at": latest.created_at
            }
        return {"price": 0, "change": 0, "volume": 0, "updated_at": None}



class IndexPriceSerializer(serializers.ModelSerializer):
    class Meta:
        model = IndexPrice
        fields = ["value", "change", "percent", "created_at"]



class IndexSerializer(serializers.ModelSerializer):
    latest_price = serializers.SerializerMethodField()

    class Meta:
        model = Index
        fields = ["name", "type", "latest_price"]

    def get_latest_price(self, obj):
        latest = obj.prices.order_by('-created_at').first()
        if latest:
            return {
                "value": latest.value,
                "change": latest.change,
                "percent": latest.percent,
                "updated_at": latest.created_at,
            }
        return {"value": 0, "change": 0, "percent": 0, "updated_at": None}



class NewsSerializer(serializers.ModelSerializer):
    class Meta:
        model = News
        fields = ['id', 'title', 'description', 'url', 'image', 'publishedAt', 'source', 'date', 'category']



class UserWatchlistSerializer(serializers.ModelSerializer):
    stock = StockSerializer(read_only=True)
    stock_id = serializers.PrimaryKeyRelatedField(
        queryset=Stock.objects.all(), source='stock', write_only=True
    )

    class Meta:
        model = UserWatchlist
        fields = ['id', 'stock', 'stock_id', 'added_at', 'favorite']

    def create(self, validated_data):
        user = self.context['request'].user
        return UserWatchlist.objects.create(user=user, **validated_data)


class IndicesModelSerializer(serializers.ModelSerializer):
    class Meta:
        model = IndicesModel
        fields = ['id', 'index', 'type', 'value', 'change', 'percent', 'created_at']



class SensexModelSerializer(serializers.ModelSerializer):
    class Meta:
        model = SensexModel
        fields = ['id', 'time', 'price']



class StockPriceModelSerializer(serializers.ModelSerializer):
    ticker = serializers.CharField(source='stock.ticker', read_only=True)
    name = serializers.CharField(source='stock.name', read_only=True)
    marketCap = serializers.IntegerField(source='stock.market_cap', read_only=True)

    class Meta:
        model = StockPrice
        fields = ['id', 'stock', 'price', 'change', 'volume', 'created_at', 'ticker', 'name', 'marketCap']

class UserPortfolioSerializer(serializers.ModelSerializer):

    class Meta:
        model = PortfolioModel
        fields = ['id', 'user', 'stock', 'quantity', 'price_bought', 'price_selled', 'added_at', 'networth', 'cashBalance', 'profit_loss', 'invested']

class PortfolioDetailSerializer(serializers.ModelSerializer):
    networth=serializers.ReadOnlyField()
    # currentPrice=serializers.ReadOnlyField()
    class Meta:
        model=PortfolioDetails
        fields=["cashBalance","profitLoss","invested","networth"]

class StockPriceHistroySerializer(serializers.ModelSerializer):
    time = serializers.DateField(source='date', read_only=True ,format="%Y-%m-%d")
    class Meta:
        model = StockPrice
        # fields = ['price', 'change', 'volume', 'created_at','open','high','low','previous_close','close','time']
        fields = ['time','open','high','low','close','volume']



        # { time: "2025-08-25", open: 145, high: 150, low: 143, close: 148, volume: 1200000 },