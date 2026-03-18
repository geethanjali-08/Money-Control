import os
import django
import random
from datetime import datetime, timedelta

# Setup Django
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "moneycontrolBE.settings")  # your settings
django.setup()

from stock.models import Index, IndexPrice  # replace stock with your app name

def populate_indices():
    # Delete existing
    IndexPrice.objects.all().delete()
    Index.objects.all().delete()

    indian_indices = ["Sensex", "Nifty 50", "Nifty Bank", "Nifty IT", "BSE Smallcap"]
    global_indices = ["Dow Jones", "Nasdaq", "FTSE", "Nikkei", "Hang Seng"]

    all_indices = [(name, "indian") for name in indian_indices] + \
                  [(name, "global") for name in global_indices]

    for name, type_ in all_indices:
        index = Index.objects.create(
            name=name,
            type=type_,
            market_value=random.uniform(1000, 60000)
        )

        last_value = index.market_value
        for i in range(10):  # create 10 historical prices
            new_value = last_value + random.uniform(-500, 500)
            change = round(new_value - last_value, 2)
            percent = round((change / last_value) * 100, 2)
            timestamp = datetime.now() - timedelta(minutes=(10-i)*5)

            IndexPrice.objects.create(
                index=index,
                value=max(new_value, 1),
                change=change,
                percent=percent,
                created_at=timestamp
            )

            last_value = new_value

    print("✅ Dummy indices populated!")

if __name__ == "__main__":
    populate_indices()
