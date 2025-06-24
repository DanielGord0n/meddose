@echo off
echo ==========================================
echo Aptamer Therapeutic Platform - Simple Setup
echo ==========================================
echo.
echo This will set up the new simplified architecture:
echo - Next.js Full-Stack Web App
echo - React Native Mobile App  
echo - Google Gemini AI Integration
echo - MongoDB Atlas Database
echo.

echo Step 1: Installing Web App Dependencies...
cd web
call npm install
if %errorlevel% neq 0 (
    echo Error installing web dependencies
    pause
    exit /b 1
)

echo.
echo Step 2: Setting up environment variables...
if not exist ".env.local" (
    echo Creating .env.local from example...
    copy .env.local.example .env.local
    echo.
    echo ==========================================
    echo IMPORTANT: Please update .env.local with:
    echo - Your MongoDB Atlas connection string
    echo - Your Google Gemini API key
    echo - Your Firebase configuration
    echo ==========================================
)

echo.
echo Step 3: Starting the web application...
echo.
echo The web app will start on http://localhost:3000
echo.
echo To set up the mobile app later, run:
echo cd mobile
echo npm install
echo expo start
echo.
echo Starting web app...
call npm run dev

pause
