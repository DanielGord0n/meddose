@echo off
echo ==========================================
echo Health Check - Aptamer Therapeutic Platform
echo ==========================================
echo.

echo Checking service health...
echo.

REM Check MongoDB
echo [1/4] MongoDB Service...
sc query MongoDB | find "RUNNING" >nul 2>&1
if %errorlevel% equ 0 (
    echo ✓ MongoDB is running
) else (
    echo ✗ MongoDB is not running
)

REM Check Backend
echo [2/4] Backend API (http://localhost:3000)...
curl -s http://localhost:3000/api/health >nul 2>&1
if %errorlevel% equ 0 (
    echo ✓ Backend API is responding
) else (
    echo ✗ Backend API is not responding
)

REM Check ML Service
echo [3/4] ML Service (http://localhost:8001)...
curl -s http://localhost:8001/health >nul 2>&1
if %errorlevel% equ 0 (
    echo ✓ ML Service is responding
) else (
    echo ✗ ML Service is not responding
)

REM Check Frontend
echo [4/4] Frontend (http://localhost:3001)...
curl -s http://localhost:3001 >nul 2>&1
if %errorlevel% equ 0 (
    echo ✓ Frontend is responding
) else (
    echo ✗ Frontend is not responding
)

echo.
echo ==========================================
echo Health Check Complete
echo ==========================================
echo.
echo Service URLs:
echo - Frontend:   http://localhost:3001
echo - Backend:    http://localhost:3000
echo - ML Service: http://localhost:8001
echo.
pause
