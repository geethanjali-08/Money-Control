from django.db import models
from django.contrib.auth.models import User


class Stock(models.Model):
    ticker = models.CharField(max_length=10, unique=True)
    name = models.CharField(max_length=100, blank=True)
    market_cap = models.BigIntegerField(default=0)

 
    shares_outstanding = models.BigIntegerField(default=0)
    eps = models.FloatField(default=0.0) 
    dividend_per_share = models.FloatField(default=0.0)
    sector = models.CharField(max_length=50, blank=True)
    exchange = models.CharField(max_length=50, blank=True)

    def __str__(self):
        return self.ticker

    @property
    def latest_price(self):
      
        latest = self.prices.order_by("-created_at").first()
        return latest.price if latest else 0
    
    @property
    def change(self):
      
        latest = self.prices.order_by("-created_at").first()
        return latest.change if latest else 0

    @property
    def pe_ratio(self):
       
        if self.eps > 0:
            return round(self.latest_price / self.eps, 2)
        return None

    @property
    def calculated_market_cap(self):
        
        if self.shares_outstanding and self.latest_price:
            return round(self.latest_price * self.shares_outstanding, 2)
        return None

    @property
    def dividend_yield(self):
     
        if self.latest_price > 0 and self.dividend_per_share > 0:
            return round((self.dividend_per_share / self.latest_price) * 100, 2)
        return 0.0


class StockPrice(models.Model):
    stock = models.ForeignKey(Stock, on_delete=models.CASCADE, related_name="prices")
    price = models.FloatField()
    change = models.FloatField(default=0.0) 
    volume = models.BigIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    open = models.FloatField(null=True, blank=True)
    high = models.FloatField(null=True, blank=True)
    low = models.FloatField(null=True, blank=True)
    previous_close = models.FloatField(null=True, blank=True)
    close = models.FloatField(null=True, blank=True)
    date = models.DateField(null=True, blank=True)

    class Meta:
        ordering = ['-date']
        verbose_name = "Stock Price"
        verbose_name_plural = "Stock Prices"

    def __str__(self):
        return f"{self.stock.ticker} - {self.price} @ {self.date}"

    @property
    def ticker(self):
        return self.stock.ticker

    @property
    def name(self):
        return self.stock.name

    @property
    def marketCap(self):
        return self.stock.market_cap



class Index(models.Model):
    INDEX_TYPES = (
        ("indian", "Indian"),
        ("global", "Global"),
    )
    name = models.CharField(max_length=50, unique=True)
    type = models.CharField(max_length=10, choices=INDEX_TYPES)
    market_value = models.FloatField(default=0)  # current value

    def __str__(self):
        return self.name



class IndexPrice(models.Model):
    index = models.ForeignKey(Index, on_delete=models.CASCADE, related_name="prices")
    value = models.FloatField()
    change = models.FloatField(default=0.0)
    percent = models.FloatField(default=0.0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.index.name} - {self.value} @ {self.created_at}"

    @property
    def is_positive(self):
   
        return self.change >= 0



class News(models.Model):
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True, null=True)
    url = models.URLField(max_length=500, blank=True, null=True)
    image = models.ImageField(upload_to='news_images/', blank=True, null=True)
    publishedAt = models.DateTimeField()
    source = models.CharField(max_length=100, blank=True, null=True)
    date=models.DateField(auto_now_add=True, null=True,blank=True)
    category=models.CharField(max_length=100, blank=True, null=True)

    class Meta:
        ordering = ['-publishedAt']

    def __str__(self):
        return self.title


class UserWatchlist(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="watchlist")
    stock = models.ForeignKey(Stock, on_delete=models.CASCADE, related_name="watchlisted_by")
    favorite = models.BooleanField(default=False)
    added_at = models.DateTimeField(auto_now_add=True)


    class Meta:
        unique_together = ("user", "stock")
        ordering = ['-added_at']

    def __str__(self):
        return f"{self.user.username} → {self.stock.ticker}"



class IndicesModel(models.Model):
    index = models.CharField(max_length=100)
    type = models.CharField(max_length=10)
    value = models.FloatField()
    change = models.FloatField()
    percent = models.FloatField()
    created_at = models.DateTimeField(auto_now_add=True)

    @property
    def positive(self):
        return self.change >= 0

    def __str__(self):
        return self.index


class SensexModel(models.Model):
    time = models.CharField(max_length=10)
    price = models.FloatField()
    date = models.DateField(auto_now_add=True, null=True)

    def __str__(self):
        return f"{self.time} - {self.price}"


class PortfolioModel(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="portfolio")
    stock = models.ForeignKey(Stock, on_delete=models.CASCADE)
    quantity = models.IntegerField()
    price_bought = models.FloatField()
    price_selled = models.FloatField(null=True, blank=True)
    added_at = models.DateTimeField(auto_now_add=True)
    # networth=models.FloatField(default=10000.0)
    

    class Meta:
        unique_together = ("user", "stock")
        ordering = ['-added_at']

    def __str__(self):
        return f"{self.user.username} - {self.stock.ticker} ({self.quantity})"
    
    


class PortfolioDetails(models.Model):
    user = models.ForeignKey(User,on_delete=models.CASCADE)
    cashBalance=models.FloatField(default=10000.0)
    profitLoss=models.FloatField(default=0.0)
    invested=models.FloatField(default=0.0)

    def __str__(self):
        return f"{self.user.username} - {self.cashBalance} "
    
    @property
    def networth(self):
        return self.cashBalance + self.invested + self.profitLoss


class StockDataModel(models.Model):
    stock=models.ForeignKey(Stock,on_delete=models.CASCADE)
    dl_model_path=models.CharField(max_length=255)
    dataset_path=models.CharField(max_length=255)

    def __str__(self):
        return f"{self.stock.ticker} Data Model"
    
    @property
    def last_60_days_data(self):
        import pandas as pd

        df = pd.read_csv(self.dataset_path)
        df = df.sort_values('Date')
        last_60_days = df['Close'].tail(60).values 

        return last_60_days.tolist()
