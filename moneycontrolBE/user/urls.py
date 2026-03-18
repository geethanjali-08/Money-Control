from django.urls import path
from .views import AccessTokenView

urlpatterns = [
    path('login/', AccessTokenView.as_view(), name='access_token'),
]