from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.exc import SQLAlchemyError
import time

from database import engine, Base
from api.routers import auth, movies, downloads, subscriptions, users

# Create all tables (in production, use Alembic)
Base.metadata.create_all(bind=engine)

app = FastAPI(title="LiteMovie Production API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Simple Rate Limiter Middleware (In-Memory for Demo)
RATE_LIMIT_DURATION = 60 # 1 minute
RATE_LIMIT_REQUESTS = 100 # 100 requests per minute
ip_tracker = {}

@app.middleware("http")
async def rate_limit_middleware(request: Request, call_next):
    client_ip = request.client.host
    current_time = time.time()
    
    # Clean up old entries
    if client_ip in ip_tracker:
        ip_tracker[client_ip] = [t for t in ip_tracker[client_ip] if current_time - t < RATE_LIMIT_DURATION]
    else:
        ip_tracker[client_ip] = []
        
    if len(ip_tracker[client_ip]) >= RATE_LIMIT_REQUESTS:
        return JSONResponse(
            status_code=429,
            content={"detail": "Too Many Requests. Please slow down."}
        )
        
    ip_tracker[client_ip].append(current_time)
    response = await call_next(request)
    return response

# Global Exception Handler
@app.exception_handler(SQLAlchemyError)
async def sqlalchemy_exception_handler(request: Request, exc: SQLAlchemyError):
    # Log the actual error to monitoring system in production
    print(f"Database Error: {exc}")
    return JSONResponse(
        status_code=500,
        content={"detail": "An internal server error occurred."}
    )

@app.exception_handler(Exception)
async def generic_exception_handler(request: Request, exc: Exception):
    print(f"Unexpected Error: {exc}")
    return JSONResponse(
        status_code=500,
        content={"detail": "An unexpected error occurred."}
    )

# Include Routers
app.include_router(auth.router, prefix="/api")
app.include_router(users.router, prefix="/api")
app.include_router(movies.router, prefix="/api")
app.include_router(downloads.router, prefix="/api")
app.include_router(subscriptions.router, prefix="/api")
