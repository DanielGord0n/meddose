import os
from pydantic_settings import BaseSettings
from typing import List

class Settings(BaseSettings):
    # Environment
    environment: str = os.getenv("ENVIRONMENT", "development")
    debug: bool = os.getenv("DEBUG", "true").lower() == "true"
    
    # API
    api_title: str = "Aptamer ML Service"
    api_version: str = "1.0.0"
    api_description: str = "Machine Learning service for aptamer therapeutic dosage recommendations"
    
    # Database
    mongodb_uri: str = os.getenv("MONGODB_URI", "mongodb://localhost:27017/aptamer_db")
    
    # Redis
    redis_url: str = os.getenv("REDIS_URL", "redis://localhost:6379")
    
    # ML Models
    model_path: str = os.getenv("MODEL_PATH", "./models")
    
    # Logging
    log_level: str = os.getenv("LOG_LEVEL", "INFO")
    
    # CORS
    allowed_origins: List[str] = ["http://localhost:3000", "http://localhost:3001"]
    
    class Config:
        env_file = ".env"
        case_sensitive = False

settings = Settings()
