from django.shortcuts import render
from django.core.cache import cache
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate

class AccessTokenView(APIView):
    permission_classes = []  
    def post(self, request):
        data = request.data
        username = data.get('username')
        password = data.get('password')
        public_key = data.get('publicKey')
        print(".....9999Received public key:", public_key)

        if not username or not password:
            return Response({"login": "failed", "error": "Username and password required"},
                            status=status.HTTP_400_BAD_REQUEST)
        if   not public_key:
            return Response({"login": "failed", "error": "Public key required"},
                            status=status.HTTP_400_BAD_REQUEST)

        user = authenticate(username=username, password=password)
        if not user:
            return Response({"login": "failed", "error": "Invalid credentials"},
                            status=status.HTTP_401_UNAUTHORIZED)

     
        refresh = RefreshToken.for_user(user)

 
        access_token_lifetime = refresh.access_token.lifetime
        cache.set(username, public_key, timeout=access_token_lifetime.total_seconds())

        print("._--___________-------->" , cache.get(username))
        return Response({
            "login": "success",
            "access": str(refresh.access_token),
            "refresh": str(refresh)
        }, status=status.HTTP_200_OK)
