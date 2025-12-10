import os
from typing import Optional, List
from dotenv import load_dotenv

# Load environment variables
load_dotenv()


class Settings:
    """Application settings"""
    
    # Database
    mongodb_url: str = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
    database_name: str = os.getenv("DATABASE_NAME", "trading_bot")
    
    # Security
    secret_key: str = os.getenv(
        "SECRET_KEY", "your-secret-key-change-in-production"
    )
    algorithm: str = os.getenv("ALGORITHM", "HS256")
    access_token_expire_minutes: int = int(
        os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "30")
    )
    
    # Zerodha Kite Connect API Settings
    kite_api_key: str = os.getenv("KITE_API_KEY", "")
    kite_api_secret: str = os.getenv("KITE_API_SECRET", "")
    kite_redirect_url: str = os.getenv("KITE_REDIRECT_URL", "")
    kite_base_url: str = "https://api.kite.trade"
    
    # App settings
    debug: bool = os.getenv("DEBUG", "true").lower() == "true"
    cors_origins: List[str] = ["http://localhost:3000"]


settings = Settings() 