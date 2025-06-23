@echo off
echo ==========================================
echo Starting Aptamer Therapeutic Platform
echo ==========================================
echo.

REM Check if we're in the correct directory
if not exist "backend" (
    echo Error: Please run this script from the project root directory
    pause
    exit /b 1
)

echo Starting all services...
echo.

REM Start MongoDB if not running
echo Checking MongoDB service...
sc query MongoDB | find "RUNNING" >nul 2>&1
if %errorlevel% neq 0 (
    echo Starting MongoDB service...
    net start MongoDB
)

REM Start Backend Service
echo Starting Backend Service...
start "Backend Service" cmd /k "cd backend && npm run dev"

REM Wait a moment
timeout /t 3 /nobreak >nul

REM Start ML Service
echo Starting ML Service...
start "ML Service" cmd /k "cd ml-service && venv\Scripts\activate && python main.py"

REM Wait a moment
timeout /t 3 /nobreak >nul

REM Start Frontend
echo Starting Frontend...
start "Frontend" cmd /k "cd frontend && npm start"

echo.
echo ==========================================
echo All services are starting...
echo ==========================================
echo.
echo Services will open in separate windows:
echo - Backend:    http://localhost:3000
echo - ML Service: http://localhost:8001  
echo - Frontend:   http://localhost:3001
echo.
echo Press any key to close this window
pause >nul
