@echo off
REM Aptamer Therapeutic Platform Setup Script for Windows
echo 🧬 Setting up Aptamer Therapeutic Platform...

REM Check if Docker is installed
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Docker is not installed. Please install Docker and try again.
    pause
    exit /b 1
)

REM Check if Docker Compose is installed
docker-compose --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Docker Compose is not installed. Please install Docker Compose and try again.
    pause
    exit /b 1
)

echo [INFO] Docker and Docker Compose are available

REM Create environment files if they don't exist
echo [INFO] Setting up environment files...

if not exist backend\.env (
    copy backend\.env.example backend\.env
    echo [SUCCESS] Created backend\.env
) else (
    echo [WARNING] backend\.env already exists
)

if not exist frontend\.env (
    copy frontend\.env.example frontend\.env
    echo [SUCCESS] Created frontend\.env
) else (
    echo [WARNING] frontend\.env already exists
)

if not exist ml-service\.env (
    copy ml-service\.env.example ml-service\.env
    echo [SUCCESS] Created ml-service\.env
) else (
    echo [WARNING] ml-service\.env already exists
)

REM Build and start services
echo [INFO] Building and starting services...

REM Start database services first
echo [INFO] Starting database services...
docker-compose up -d mongodb redis

REM Wait for databases to be ready
echo [INFO] Waiting for databases to initialize...
timeout /t 10 /nobreak >nul

REM Start all services
echo [INFO] Starting all services...
docker-compose up -d

REM Wait for services to start
echo [INFO] Waiting for services to start...
timeout /t 30 /nobreak >nul

echo [SUCCESS] 🎉 Aptamer Therapeutic Platform setup complete!
echo.
echo 📱 Access the application:
echo    Frontend: http://localhost:3000
echo    Backend API: http://localhost:3001
echo    ML Service: http://localhost:8000
echo    API Docs: http://localhost:8000/docs
echo.
echo 🔐 Default login credentials:
echo    Admin: admin@aptamer-therapeutics.com / admin123
echo    Doctor: doctor@aptamer-therapeutics.com / doctor123
echo.
echo 📋 Useful commands:
echo    View logs: docker-compose logs -f
echo    Stop services: docker-compose down
echo    Rebuild: docker-compose build
echo.
echo [INFO] Happy coding! 🧬
pause
