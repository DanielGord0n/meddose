@echo off
echo ==========================================
echo Aptamer Therapeutic Platform - Local Setup
echo ==========================================
echo.

REM Check if we're in the correct directory
if not exist "backend" (
    echo Error: Please run this script from the project root directory
    echo Expected to find: backend, frontend, ml-service directories
    pause
    exit /b 1
)

echo Step 1: Setting up Backend...
cd backend
if not exist ".env" (
    echo Creating backend .env file...
    copy .env.example .env
)
echo Installing backend dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Error installing backend dependencies
    pause
    exit /b 1
)
cd ..

echo.
echo Step 2: Setting up ML Service...
cd ml-service
if not exist ".env" (
    echo Creating ML service .env file...
    copy .env.example .env
)
if not exist "venv" (
    echo Creating Python virtual environment...
    python -m venv venv
    if %errorlevel% neq 0 (
        echo Error creating virtual environment. Make sure Python is installed.
        pause
        exit /b 1
    )
)
echo Activating virtual environment and installing dependencies...
call venv\Scripts\activate.bat
pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo Error installing Python dependencies
    pause
    exit /b 1
)
call venv\Scripts\deactivate.bat
cd ..

echo.
echo Step 3: Setting up Frontend...
cd frontend
if not exist ".env" (
    echo Creating frontend .env file...
    copy .env.example .env
)
echo Installing frontend dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Error installing frontend dependencies
    pause
    exit /b 1
)
cd ..

echo.
echo Step 4: Checking MongoDB...
net start MongoDB >nul 2>&1
if %errorlevel% equ 0 (
    echo MongoDB service is running
) else (
    echo Warning: MongoDB service may not be running
    echo Please ensure MongoDB is installed and running
)

echo.
echo ==========================================
echo Setup Complete!
echo ==========================================
echo.
echo To start the services manually:
echo 1. Backend:   cd backend ^&^& npm run dev
echo 2. ML Service: cd ml-service ^&^& venv\Scripts\activate ^&^& python main.py
echo 3. Frontend:  cd frontend ^&^& npm start
echo.
echo Or run: start-services.bat
echo.
pause
