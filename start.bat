@echo off
echo.
echo =====================================
echo   Aptamer Therapeutic Platform
echo =====================================
echo.
echo Web app running at: http://localhost:3000
echo.
echo For mobile app:
echo 1. Go to https://snack.expo.dev
echo 2. Copy code from mobile-simple/App.tsx
echo 3. Test instantly!
echo.
echo HOW TO RUN THIS:
echo ----------------
echo 1. Navigate to the mobile folder:
echo     cd mobile
echo 2. Install dependencies:
echo     npm install
echo 3. Start the Expo server:
echo     npx expo start --clear
echo 4. If missing dependencies, install:
echo     npm install styled-components@latest @emotion/react@latest react-native-web@latest
npm install @react-native-community/netinfo
echo 5. Update packages:
echo     npm update
echo.
echo FOR BACKEND:
echo ------------
echo 1. Navigate to backend folder:
echo     cd backend
echo 2. Install dependencies:
echo     npm install nodemailer helmet validator
echo 3. Start backend:
echo     npm run dev
echo 4. Check API at:
echo     http://localhost:5000/
echo     (You should see "aptamer API is working")
echo.
pause
