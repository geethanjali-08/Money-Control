from django.urls import path
from . import views

urlpatterns = [
    path('marketMovers/', views.MarketMoversView.as_view(), name='market-movers'),
    path("indices/", views.IndicesView.as_view(), name="indices"),
    path("news/", views.NewsListView.as_view(), name="news-list"),
    path("watchlist/", views.UserWatchlistView.as_view(), name="user-watchlist"),
    path("indices/indian/", views.IndiaIndicesView.as_view(), name="india-indices"),
    path("indices/global/", views.GlobalIndicesView.as_view(), name="global-indices"),
    path("sensex/", views.SensexOverviewView.as_view(), name="sensex-overview"),
    path("list/", views.StockListView.as_view(), name="stock-list"),
    # path('<str:id>/', views.StockDetailView.as_view(), name='stock-detail'),
    path('detail/<str:id>/', views.StockInDetailView.as_view(), name='stock-in-detail'),
    path('news/all/', views.AllNewsView.as_view(), name='all-news'),
    path('watchlist/all/', views.AllWatchlistView.as_view(), name='all-watchlist'),
    path('watchlist/delete/<str:id>/', views.RemoveWatchListItemView.as_view(), name='delete-watchlist'),
    path('watchlist/favorite/<str:id>/', views.ToggleFavoriteView.as_view(), name='toggle-favorite'),
    path('watchlist/add/<str:id>/', views.addWatchListItemView.as_view(), name='add-watchlist'),
    path('portfolio/', views.UserPortfolioView.as_view(), name='user-portfolio'),
    path('portfolio/add/<str:id>/', views.AddStockToProtfolioView.as_view(), name='add-to-portfolio'),
    path('portfolio/sell/<str:id>/', views.SellPortfolioItemView.as_view(), name='sell-from-portfolio'),
    path('portfolio/detail/',views.PortfolioDetailView.as_view(),name="portfolio detail"),
    path('analaytics/<str:id>/',views.StockAnalysisView.as_view(),name="stock-analytics"),
    path('fundamentals/<str:id>/',views.StockFundamentalsView.as_view(),name="stock-fundamentals"),
    path('price-history/<str:id>/',views.StockPriceHistoryView.as_view(),name="stock-price-history"),
    path("predict/<int:id>/", views.PredictNextDayAPIView.as_view(), name="predict-next-day"),
]
