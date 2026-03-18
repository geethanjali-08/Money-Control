from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from user.authentication import DeviceSignatureAuthentication

class HelloView(APIView):

    authentication_classes = [DeviceSignatureAuthentication]
    def get(self, request):
        return Response({"username": request.user.username}, status=status.HTTP_200_OK)