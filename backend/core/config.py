from pydantic_settings import BaseSettings, SettingsConfigDict
from functools import lru_cache

class Settings(BaseSettings):
    PROJECT_NAME: str = "LiteMovie Production API"
    DATABASE_URL: str = "sqlite:///./litemovie.db"
    SECRET_KEY: str = "supersecret_vista_key_change_in_production"
    DOWNLOAD_SECRET_KEY: str = "supersecret_hmac_key_for_downloads"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days
    DOWNLOAD_LINK_EXPIRE_MINUTES: int = 120  # 2 hours

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

@lru_cache()
def get_settings():
    return Settings()
