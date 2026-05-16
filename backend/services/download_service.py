import hmac
import hashlib
import time
from urllib.parse import urlencode
from core.config import get_settings

settings = get_settings()

def generate_signed_url(movie_id: str, quality: str, base_url: str) -> str:
    """
    Generate a time-limited, cryptographically signed URL.
    """
    expires = int(time.time()) + (settings.DOWNLOAD_LINK_EXPIRE_MINUTES * 60)
    
    # Payload to sign
    payload = f"{movie_id}:{quality}:{expires}"
    
    # Generate HMAC-SHA256 signature
    signature = hmac.new(
        settings.DOWNLOAD_SECRET_KEY.encode('utf-8'),
        payload.encode('utf-8'),
        hashlib.sha256
    ).hexdigest()
    
    # Construct URL with query parameters
    params = {
        "quality": quality,
        "expires": expires,
        "signature": signature
    }
    
    return f"{base_url}/api/downloads/{movie_id}/file?{urlencode(params)}"

def verify_signature(movie_id: str, quality: str, expires: int, signature: str) -> bool:
    """
    Verify the signature and check expiration.
    """
    if int(time.time()) > expires:
        return False
        
    payload = f"{movie_id}:{quality}:{expires}"
    expected_signature = hmac.new(
        settings.DOWNLOAD_SECRET_KEY.encode('utf-8'),
        payload.encode('utf-8'),
        hashlib.sha256
    ).hexdigest()
    
    return hmac.compare_digest(expected_signature, signature)
