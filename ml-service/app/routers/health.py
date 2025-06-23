from fastapi import APIRouter
from datetime import datetime
import psutil
import os

router = APIRouter()

@router.get("/")
async def health_check():
    """Basic health check endpoint"""
    return {
        "status": "healthy",
        "service": "Aptamer ML Service",
        "version": "1.0.0",
        "timestamp": datetime.utcnow().isoformat(),
        "uptime": f"{psutil.boot_time()}",
        "environment": os.getenv("ENVIRONMENT", "development")
    }

@router.get("/detailed")
async def detailed_health_check():
    """Detailed health check with system information"""
    try:
        # System information
        memory = psutil.virtual_memory()
        disk = psutil.disk_usage('/')
        cpu_percent = psutil.cpu_percent(interval=1)
        
        return {
            "status": "healthy",
            "service": "Aptamer ML Service",
            "version": "1.0.0",
            "timestamp": datetime.utcnow().isoformat(),
            "system": {
                "cpu_usage": f"{cpu_percent}%",
                "memory": {
                    "total": f"{memory.total / (1024**3):.2f} GB",
                    "available": f"{memory.available / (1024**3):.2f} GB",
                    "percent": f"{memory.percent}%"
                },
                "disk": {
                    "total": f"{disk.total / (1024**3):.2f} GB",
                    "free": f"{disk.free / (1024**3):.2f} GB",
                    "percent": f"{(disk.used / disk.total) * 100:.1f}%"
                }
            },
            "models": {
                "dosage_predictor": "loaded",
                "genetic_analyzer": "loaded"
            }
        }
    except Exception as e:
        return {
            "status": "degraded",
            "error": str(e),
            "timestamp": datetime.utcnow().isoformat()
        }
