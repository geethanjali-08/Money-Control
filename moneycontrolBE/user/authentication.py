import base64
import json
from rest_framework import authentication, exceptions
from Crypto.PublicKey import RSA
from Crypto.Signature import pkcs1_15
from Crypto.Hash import SHA256
from django.core.cache import cache
from rest_framework_simplejwt.authentication import JWTAuthentication


class DeviceSignatureAuthentication(authentication.BaseAuthentication):
    """
    Custom authentication: verifies JWT and device signature.
    Supports device-bound requests for GET, POST, PATCH, DELETE.
    """

    def authenticate(self, request):
        # --- Step 1: Verify JWT ---
        jwt_auth = JWTAuthentication()
        try:
            auth_header = request.headers.get("Authorization")
            if not auth_header or not auth_header.startswith("Bearer "):
                raise exceptions.AuthenticationFailed("No JWT or bad format")

            raw_token = auth_header.split("Bearer ")[1]
            validated_token = jwt_auth.get_validated_token(raw_token)
            user = jwt_auth.get_user(validated_token)
        except Exception:
            raise exceptions.AuthenticationFailed("Invalid JWT")

        # --- Step 2: Verify device signature ---
        device_id = request.data.get("device_id") or request.query_params.get("device_id")
        signature_b64 = request.headers.get("X-Device-Signature")
        if not device_id or not signature_b64:
            raise exceptions.AuthenticationFailed("Missing device signature")

        # --- Canonical payload (sorted keys) ---
        if request.method == "GET":
            # Convert QueryDict to plain dict for signing
            payload_json = {k: v[0] for k, v in request.query_params.lists()}
        else:
            payload_json = request.data.copy()

        sorted_payload_str = json.dumps(payload_json, sort_keys=True)

        # --- Retrieve public key from cache ---
        public_key = cache.get(device_id)
        if not public_key:
            raise exceptions.AuthenticationFailed("Device not registered or token expired")

        # --- Verify RSA signature ---
        try:
            pkcs1_15.new(RSA.import_key(public_key)).verify(
                SHA256.new(sorted_payload_str.encode()),
                base64.b64decode(signature_b64)
            )
        except (ValueError, TypeError):
            raise exceptions.AuthenticationFailed("Invalid device signature")

        # --- Successful authentication ---
        return (user, validated_token)
