from pydantic import BaseModel
from typing import List, Optional

class DownloadLinkOut(BaseModel):
    quality: str
    tag: str
    # url is not included here, we will replace it with signed_url
    signed_url: Optional[str] = None

    class Config:
        from_attributes = True

class CommentBase(BaseModel):
    text: str
    rating: Optional[float] = None

class CommentCreate(CommentBase):
    pass

class CommentOut(CommentBase):
    id: int
    user_id: int
    movie_id: str
    created_at: str
    
    class Config:
        from_attributes = True

class MovieBase(BaseModel):
    id: str
    title: str
    year: int
    durationMin: int
    rating: float
    genres: str
    poster: str
    backdrop: str
    description: str

class MovieOut(MovieBase):
    pass
    # comments and download_links fetched separately based on access

    class Config:
        from_attributes = True
