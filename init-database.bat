@echo off
echo ==========================================
echo Initializing MongoDB Database
echo ==========================================
echo.

REM Check if MongoDB is running
sc query MongoDB | find "RUNNING" >nul 2>&1
if %errorlevel% neq 0 (
    echo MongoDB service is not running. Starting it...
    net start MongoDB
    if %errorlevel% neq 0 (
        echo Error: Could not start MongoDB service
        echo Please ensure MongoDB is installed correctly
        pause
        exit /b 1
    )
    echo Waiting for MongoDB to start...
    timeout /t 5 /nobreak >nul
)

echo MongoDB is running. Initializing database...
echo.

REM Navigate to database init directory
cd database\init

echo Running database initialization script...
mongosh --quiet < 01-init.js
if %errorlevel% neq 0 (
    echo Error running initialization script
    pause
    exit /b 1
)

echo Running sample data insertion script...
mongosh --quiet < 02-sample-data.js
if %errorlevel% neq 0 (
    echo Error running sample data script
    pause
    exit /b 1
)

cd ..\..

echo.
echo ==========================================
echo Database initialization complete!
echo ==========================================
echo.
echo Sample users created:
echo - Admin: admin@aptamer-therapeutics.com / admin123
echo - Doctor: doctor@aptamer-therapeutics.com / doctor123
echo.
echo Database: aptamer_therapeutic
echo.
pause
