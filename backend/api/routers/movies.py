from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from database import get_db
from models.movie import Movie
from schemas.movie import MovieOut
from core.dependencies import get_optional_user

router = APIRouter(prefix="/movies", tags=["movies"])

@router.get("", response_model=List[MovieOut])
def get_movies(db: Session = Depends(get_db), current_user = Depends(get_optional_user)):
    # Guest and Auth users can both browse
    return db.query(Movie).all()

@router.get("/{movie_id}", response_model=MovieOut)
def get_movie(movie_id: str, db: Session = Depends(get_db), current_user = Depends(get_optional_user)):
    # Guest and Auth users can both view details
    movie = db.query(Movie).filter(Movie.id == movie_id).first()
    if not movie:
        raise HTTPException(status_code=404, detail="Movie not found")
    return movie
