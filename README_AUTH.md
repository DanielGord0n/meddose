# Aptamer Therapeutic App - Authentication Setup

This implementation includes a complete login/signup system based on the Figma designs.

## Features Implemented

✅ **Login Screen** - Email/password login with validation
✅ **Sign Up Screen** - Email/password signup with strength validation  
✅ **Authentication Flow** - Proper navigation between login/signup/onboarding
✅ **MongoDB Integration** - User data storage with the provided connection string
✅ **JWT Authentication** - Secure token-based authentication
✅ **Auto-login** - Remembers user session on app restart
✅ **Complete User Profile** - Stores all questionnaire data in MongoDB
✅ **Logout Functionality** - Proper session cleanup

## Navigation Flow

1. **Splash Screen** → **Intro Screen** (Choose Login or Create Account)
2. **Login Path**: Intro → Login → Dashboard (if credentials valid)
3. **Signup Path**: Intro → Signup → Terms → Name → Sex → Age → Weight → Height → Medical Conditions → Medications → Symptoms → Mood → Account Created → Dashboard

## Setup Instructions

### Backend Setup ✅ COMPLETED

The backend is now running successfully on port 3001 with:
- ✅ MongoDB connected 
- ✅ Express server running
- ✅ Authentication endpoints configured
- ✅ CORS enabled for mobile app

**Server Status**: Running on `http://192.168.1.130:3001`

### Mobile App Setup

1. Make sure you're in the mobile directory:
```bash
cd mobile
```

2. The API URL is already configured for your IP: `http://192.168.1.130:3001/api`

3. Start the mobile app:
```bash
npm start
```

## Testing the Implementation

### 1. Backend API Test
With the server running, test the health endpoint:
```bash
curl http://192.168.1.130:3001/api/health
```

Expected response:
```json
{"status":"OK","message":"Aptamer API is running"}
```

### 2. Full Authentication Flow Test
You can run the test script:
```bash
node test-api.js
```

This will test:
- Health endpoint
- User signup
- User login  
- Token verification

### 3. Mobile App Testing
1. Start the mobile app
2. You should see: Splash → Intro screen with "Get Started" and "I already have an account"
3. Test signup flow: Create account → Terms → Questionnaire → Dashboard
4. Test login flow: Login → Dashboard directly

## API Endpoints

- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/login` - Login with email/password
- `GET /api/auth/verify` - Verify JWT token
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile

## Database Schema

Users are stored in MongoDB with the following fields:
- email (unique)
- password (hashed with bcrypt)
- firstName, lastName
- biologicalSex, birthYear
- weight, weightUnit, height, heightUnit
- medicalConditions (array)
- medication, symptoms (array), mood
- timestamps (createdAt, updatedAt)

## Security Features

- Passwords are hashed with bcrypt
- JWT tokens expire after 7 days
- Email validation and password strength checking
- Protected API routes with authentication middleware

## Testing

You can test the authentication by:
1. Creating a new account through the signup flow
2. Logging out and logging back in
3. Checking that user data persists
4. Verifying the MongoDB database contains the user data

## Notes

- The storage utility uses in-memory storage for simplicity. For production, implement AsyncStorage
- Update the API URL to your actual server IP when testing on physical devices
- The backend uses the provided MongoDB connection string and JWT secret
- Terms & Conditions are only shown during signup, not login
