#/Users/kpaa/Desktop/REP/CANARA_SHARE.csv
import pandas as pd
import os
import django


os.environ.setdefault("DJANGO_SETTINGS_MODULE", "moneycontrolBE.settings")  # your settings
django.setup()


from stock.models import StockDataModel,StockPrice,Stock

df=pd.read_csv("/Users/kpaa/Desktop/REP/CANARA_SHARE.csv")
df['Date'] = pd.to_datetime(df['Date '], format='%d-%b-%Y') 
stock=Stock.objects.filter(ticker="CANBK").first()
data_model=StockDataModel.objects.create(
    stock=stock,
    dl_model_path="/path/to/dl_model.h5",
    dataset_path="/Users/kpaa/Desktop/REP/DL/CANBK.csv"
)
data_model.save()
print("✅ StockDataModel created for CANARA")

data=df.head(80)
for _,i in data.iterrows():
    print(i)
    stock_price=StockPrice.objects.create(
        stock=stock,
        price=i['close '],
        date=i['Date'].date(),
        change=i['close '] - i['OPEN '],
        volume=int(i['VOLUME '].replace(',', '')),
        open=i['OPEN '],
        high=i['HIGH '],
        low = i['LOW '],
        previous_close = i['PREV. CLOSE '],
        close = i['close ']
    )
    stock_price.save()

print("✅ StockPrice entries created for CANARA")