from django.contrib import admin
from . import models
# Register your models here.
admin.site.register(models.Stock)
admin.site.register(models.Index)
admin.site.register(models.News)
admin.site.register(models.StockPrice)
admin.site.register(models.IndexPrice)
admin.site.register(models.UserWatchlist)
admin.site.register(models.IndicesModel)
admin.site.register(models.SensexModel)
admin.site.register(models.PortfolioModel)
admin.site.register(models.PortfolioDetails)
admin.site.register(models.StockDataModel)