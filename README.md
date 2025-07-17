# Aptamer Therapeutic Platform

A simple, clean platform for aptamer therapeutics with AI-powered dosage calculation.

## Project Structure

```
aptamer_therapeutic/
├── web/                    # Next.js web application
├── mobile-simple/          # React Native mobile app
├── shared/                 # Shared TypeScript types
└── start.bat              # Quick start script
```

## Features

- **Web App**: Add patients and calculate dosages using AI
- **Mobile App**: Mobile interface for the same functionality
- **AI Integration**: Google Gemini AI for dosage calculations
- **Database**: MongoDB for patient data storage

## Quick Start

1. Run `start.bat` for setup instructions
2. Configure environment variables in `web/.env.local`
3. Start web app: `cd web && npm run dev`
4. Start mobile app: `cd mobile-simple && npm start`

## Requirements

- Node.js 18+
- MongoDB Atlas account
- Google Gemini API key
- Expo CLI (for mobile)

## Configuration

Update `web/.env.local` with your credentials:

```
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
```

## Development

- Web app runs on `http://localhost:3000`
- Mobile app uses Expo for development and testing
- Both apps share the same API endpoints and data types

Simple, clean, and functional.


## Data Base Configuration

whenever your IP changes just run ./update-ip.sh