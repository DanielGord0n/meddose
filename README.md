# Aptamer Therapeutic - AI-Powered Medication Dosage Calculator

A comprehensive medical application that provides AI-powered medication dosage recommendations using Google's Gemini AI, with complete user authentication, medical history tracking, and professional-grade security features.

## 🏗️ Architecture

```
aptamer_therapeutic/
├── backend/            # Node.js + Express API server
│   ├── models/        # MongoDB data models
│   ├── utils/         # Utility functions and audit logging
│   └── server.js      # Main server application
├── mobile/            # React Native Expo application
│   ├── assets/        # Images and static resources
│   ├── lib/           # Shared utilities and constants
│   └── src/           # Application source code
│       ├── navigation/# Navigation components
│       ├── screens/   # Screen components
│       └── styles/    # Styling components
└── web/               # Next.js web application (planned)
```

## ✨ Features

### 🔐 Authentication & Security
- **JWT Authentication** with secure token management
- **Email Verification** for account creation
- **Password Reset** functionality
- **HIPAA-Compliant** audit logging
- **Rate Limiting** for API protection
- **bcrypt** password hashing

### 🧠 AI-Powered Dosage Calculation
- **Dual Gemini AI Integration** with automatic fallback
  - Primary: Gemini 1.5 Flash
  - Fallback: Gemini 2.0 Flash (Experimental)
- **Comprehensive Medical Assessment** (15-step flow)
- **Evidence-Based Recommendations** with detailed calculations
- **OTC & Prescription Medication** support
- **Safety Considerations** and contraindication checks

### 📱 Mobile Application
- **React Native + Expo** cross-platform support
- **Professional UI/UX** with smooth animations
- **Comprehensive Onboarding** flow
- **Medical History Tracking** with automatic saving
- **Assessment History** with detailed records
- **Smart Navigation** with dynamic step handling

### 🗄️ Data Management
- **MongoDB Atlas** cloud database
- **Assessment History** storage and retrieval
- **User Profile Management** with medical data
- **Audit Logging** for compliance
- **Data Validation** and sanitization

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- MongoDB Atlas account
- Google AI Studio API keys
- Expo CLI for mobile development

### Backend Setup
```bash
cd backend
npm install
npm start
```

### Mobile App Setup  
```bash
cd mobile
npm install
npx expo start
```

## 🔧 Configuration

The application uses a `.env` file in the project root:

```env
# Database
MONGO_URI=your_mongodb_connection_string

# Authentication
JWT_SECRET=your_jwt_secret_key

# Email Service
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_SERVICE=gmail

# AI Services
GEMINI_API_KEY=your_primary_gemini_api_key
GEMINI_FALLBACK_API_KEY=your_fallback_gemini_api_key

# Server  
PORT=3001
```

### Get Gemini API Keys
1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Create two API keys (primary and fallback)
3. Add them to your `.env` file

## 📋 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create account with verification
- `POST /api/auth/verify-signup` - Verify email code
- `POST /api/auth/login` - User login
- `POST /api/auth/request-password-reset` - Password reset request
- `POST /api/auth/reset-password` - Complete password reset

### User Management
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile
- `DELETE /api/user/profile` - Delete account

### Medical Services
- `POST /api/calculate-dosage` - AI dosage calculation
- `POST /api/history` - Save assessment history
- `GET /api/history` - Retrieve assessment history

### System
- `GET /api/health` - Health check

## 🔒 Security Features

- **Rate Limiting**: Prevents API abuse
- **Helmet.js**: Security headers
- **CORS Protection**: Cross-origin request handling
- **Input Validation**: All inputs sanitized and validated
- **JWT Expiration**: Automatic token expiry
- **Audit Logging**: Comprehensive activity tracking
- **Password Strength**: Enforced strong passwords

## 🎯 Medical Assessment Flow

1. **Medication Selection** - Choose from comprehensive medication list
2. **Prescription Verification** - Validate prescription status
3. **Medical History** - Previous medication experience
4. **Side Effects** - Track adverse reactions
5. **Current Symptoms** - Assess present condition
6. **Vital Information** - Mood, sleep, activity level
7. **Recent Medications** - 24-hour medication history
8. **Dietary Factors** - Last meal timing
9. **AI Analysis** - Comprehensive dosage calculation
10. **Results & Recommendations** - Evidence-based guidance
11. **History Saving** - Automatic record keeping

## 🛠️ Development

### Code Structure
- **Clean Architecture** with separation of concerns
- **TypeScript** for type safety
- **ESLint + Prettier** for code formatting
- **Professional Error Handling** throughout
- **Comprehensive Logging** for debugging

### Testing
The application includes comprehensive error handling and logging for production monitoring.

## 🏥 Medical Compliance

- **HIPAA-Compliant** data handling
- **Audit Trails** for all medical interactions
- **Evidence-Based** AI recommendations
- **Professional Medical** disclaimers and safety warnings
- **Secure Data** encryption and storage

## 📱 Supported Platforms

- **iOS**: Native iOS app via Expo
- **Android**: Native Android app via Expo
- **Web**: Next.js web application (planned)

## 📝 License

This project is proprietary and confidential. All rights reserved.

## 🤝 Support

For technical support or questions, please contact the development team.

Simple, clean, and functional.


## Data Base Configuration

whenever your IP changes just run ./update-ip.sh