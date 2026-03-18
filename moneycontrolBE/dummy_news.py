import os
import django
from datetime import datetime, timedelta
import random

# Setup Django environment
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "moneycontrolBE.settings")  # your settings module
django.setup()

from stock.models import News  # replace `stock` with your app name

def populate_news():
    # Delete existing news
    News.objects.all().delete()

    titles = [
        "Stock Market Hits All-Time High",
        "Tech Companies Lead Gains",
        "Nifty 50 Drops Amid Global Concerns",
        "Sensex Rebounds After Minor Slump",
        "Investors Eye Upcoming Earnings Reports",
        "Global Indices Show Volatility",
        "Banking Sector Sees Strong Growth",
        "IT Stocks Underperform",
        "Oil Prices Surge Impacting Markets",
        "Economic Data Boosts Investor Confidence",
        "Government Announces New Reforms",
        "Inflation Figures Affect Market Sentiment",
        "Exports Drive Market Optimism",
        "Dow Jones Records Strong Close",
        "NASDAQ Tech Rally Continues",
        "FTSE Gains on Positive GDP Data",
        "Nikkei Rises on Strong Yen Performance",
        "Hang Seng Volatile Amid Trade News",
        "BSE Smallcap Stocks Lead Rally",
        "Investors Cautious Ahead of Policy Meet"
    ]

    for i, title in enumerate(titles):
        published_at = datetime.now() - timedelta(hours=i*2)  # spaced out timestamps
        News.objects.create(
            title=title,
            description=f"This is a short summary for: {title}",
            url=f"https://example.com/news/{i+1}",
            imageUrl=f"https://via.placeholder.com/300x200?text=News+{i+1}",
            publishedAt=published_at,
            source="Example News"
        )

    print("✅ Dummy news articles populated successfully!")

if __name__ == "__main__":
    populate_news()
