from sqlalchemy import Column, Integer, String, Float, ForeignKey
from sqlalchemy.orm import relationship
from database import Base

class Movie(Base):
    __tablename__ = "movies"

    id = Column(String, primary_key=True, index=True)
    title = Column(String)
    year = Column(Integer)
    durationMin = Column(Integer)
    rating = Column(Float)
    genres = Column(String)
    poster = Column(String)
    backdrop = Column(String)
    description = Column(String)

    download_links = relationship("DownloadLink", back_populates="movie")
    comments = relationship("Comment", back_populates="movie")

class DownloadLink(Base):
    __tablename__ = "download_links"

    id = Column(Integer, primary_key=True, index=True)
    movie_id = Column(String, ForeignKey("movies.id"))
    quality = Column(String)
    tag = Column(String)
    url = Column(String) # Raw URL if needed, but we'll use signed URLs in output

    movie = relationship("Movie", back_populates="download_links")

class Comment(Base):
    __tablename__ = "comments"

    id = Column(Integer, primary_key=True, index=True)
    movie_id = Column(String, ForeignKey("movies.id"))
    user_id = Column(Integer, ForeignKey("users.id"))
    text = Column(String)
    rating = Column(Float, nullable=True)
    created_at = Column(String) # Or DateTime

    movie = relationship("Movie", back_populates="comments")
