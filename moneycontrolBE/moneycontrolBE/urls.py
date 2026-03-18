from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import TokenRefreshView, TokenObtainPairView
from .views import HelloView
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    # path('api/login/', TokenObtainPairView.as_view(), name="login"),
    # path('api/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('api/hello/', HelloView.as_view(), name='hello'),
    path('api/user/', include('user.urls')),
    path('api/stock/', include('stock.urls')),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
