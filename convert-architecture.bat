@echo off
echo ==========================================
echo Converting to Updated Architecture
echo Next.js + React Native + Gemini + MongoDB Atlas
echo ==========================================
echo.

echo Step 1: Creating Next.js Web App...
if exist "web" (
    echo Web directory already exists, skipping...
) else (
    npx create-next-app@latest web --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
)

echo.
echo Step 2: Setting up React Native Mobile App...
if exist "mobile" (
    echo Mobile directory already exists, skipping...
) else (
    npx react-native@latest init AptamerMobile --directory mobile
)

echo.
echo Step 3: Updating Backend for Gemini API...
cd backend
if not exist ".env" (
    copy .env.example .env
)
echo.
echo Please update backend/.env with:
echo GEMINI_API_KEY=your_google_gemini_api_key
echo MONGODB_URI=your_mongodb_atlas_connection_string
echo.

echo.
echo ==========================================
echo Architecture Update Complete!
echo ==========================================
echo.
echo Next steps:
echo 1. Get Google Gemini API key from https://ai.google.dev/
echo 2. Set up MongoDB Atlas at https://www.mongodb.com/atlas
echo 3. Update backend/.env with your credentials
echo 4. Run: npm run dev (in web folder for Next.js)
echo 5. Run: npm run android (in mobile folder for React Native)
echo.
pause
