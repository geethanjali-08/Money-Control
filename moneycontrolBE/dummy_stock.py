import os
import django
import random
from datetime import datetime, timedelta

# ---- Setup Django environment ----
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "moneycontrolBE.settings")  # replace with your settings module
django.setup()

# ---- Import models ----
from stock.models import Stock, StockPrice

# ---- Prepopulate data ----
def populate_stocks():
    tickers = [
        "RELIANCE", "TCS", "INFY", "HDFC", "ICICI", "LT", "SBIN",
        "HCLTECH", "KOTAKBANK", "MARUTI", "AXISBANK", "WIPRO",
        "BHARTIARTL", "TECHM", "BAJAJ-AUTO", "ITC", "ONGC",
        "SUNPHARMA", "TATAMOTORS", "M&M"
    ]

    # Clear existing data
    StockPrice.objects.all().delete()
    Stock.objects.all().delete()

    for ticker in tickers:
        stock = Stock.objects.create(
            ticker=ticker,
            name=f"{ticker} Ltd.",
            market_cap=random.randint(5000, 200000) * 1000000
        )

        last_price = random.randint(100, 5000)
        for i in range(10):  # create 10 historical prices
            new_price = last_price + random.randint(-50, 50)
            change = 0 if last_price == 0 else round(((new_price - last_price)/last_price)*100, 2)
            volume = random.randint(100000, 5000000)
            timestamp = datetime.now() - timedelta(minutes=(10-i)*5)

            StockPrice.objects.create(
                stock=stock,
                price=max(new_price, 1),
                change=change,
                volume=volume,
                created_at=timestamp
            )

            last_price = new_price

    print("✅ Database prepopulated with dummy stock data!")

# ---- Run ----
if __name__ == "__main__":
    populate_stocks()
