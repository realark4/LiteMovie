from fastapi import APIRouter, Depends, HTTPException, status, Request
from fastapi.responses import RedirectResponse
from sqlalchemy.orm import Session
from typing import List

from database import get_db
from models.movie import DownloadLink, Movie
from schemas.movie import DownloadLinkOut
from core.dependencies import get_subscribed_user
from services.download_service import generate_signed_url, verify_signature

router = APIRouter(prefix="/downloads", tags=["downloads"])

@router.get("/{movie_id}", response_model=List[DownloadLinkOut])
def get_movie_downloads(
    request: Request,
    movie_id: str, 
    current_user = Depends(get_subscribed_user), 
    db: Session = Depends(get_db)
):
    movie = db.query(Movie).filter(Movie.id == movie_id).first()
    if not movie:
        raise HTTPException(status_code=404, detail="Movie not found")
        
    base_url = str(request.base_url).rstrip('/')
    
    output = []
    for link in movie.download_links:
        signed_url = generate_signed_url(movie_id, link.quality, base_url)
        output.append(DownloadLinkOut(
            quality=link.quality,
            tag=link.tag,
            signed_url=signed_url
        ))
    return output

@router.get("/{movie_id}/file")
def download_file(movie_id: str, quality: str, expires: int, signature: str, db: Session = Depends(get_db)):
    """
    Publicly accessible endpoint that verifies the HMAC signature.
    If valid, redirects to the actual CDN URL.
    """
    if not verify_signature(movie_id, quality, expires, signature):
        raise HTTPException(status_code=403, detail="Invalid or expired download link")
        
    link = db.query(DownloadLink).filter(
        DownloadLink.movie_id == movie_id,
        DownloadLink.quality == quality
    ).first()
    
    if not link:
        raise HTTPException(status_code=404, detail="File not found")
        
    # Redirect to the actual file (e.g. S3 or CDN)
    return RedirectResponse(url=link.url)
