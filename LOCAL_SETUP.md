# Local Development Setup Guide

This guide will help you set up the Aptamer Therapeutic Platform for local development without Docker.

## Prerequisites

Before starting, ensure you have the following installed on your Windows machine:

1. **Node.js** (v18 or higher) - [Download from nodejs.org](https://nodejs.org/)
2. **Python** (v3.9 or higher) - [Download from python.org](https://www.python.org/)
3. **MongoDB Community Edition** - [Download from mongodb.com](https://www.mongodb.com/try/download/community)
4. **Git** - [Download from git-scm.com](https://git-scm.com/)

## Step 1: Clone and Setup Project Structure

The project structure is already set up. Navigate to your project directory:

```powershell
cd "c:\Users\gordo\Projects\Aptamer\aptamer_therapeutic"
```

## Step 2: MongoDB Setup

### Install MongoDB

1. Download MongoDB Community Edition for Windows
2. Install with default settings
3. MongoDB will run as a Windows service automatically

### Verify MongoDB Installation

```powershell
# Check if MongoDB service is running
Get-Service -Name MongoDB

# Connect to MongoDB (should open MongoDB shell)
mongosh
```

### Initialize Database

```powershell
# Navigate to database init directory
cd database\init

# Run initialization scripts
mongosh < 01-init.js
mongosh < 02-sample-data.js
```

## Step 3: Backend Service Setup

```powershell
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create local environment file
Copy-Item .env.example .env

# Start the backend service
npm run dev
```

The backend will run on http://localhost:3000

## Step 4: ML Service Setup

```powershell
# Navigate to ML service directory
cd ml-service

# Create Python virtual environment
python -m venv venv

# Activate virtual environment
.\venv\Scripts\Activate.ps1

# Install dependencies
pip install -r requirements.txt

# Create local environment file
Copy-Item .env.example .env

# Start the ML service
python main.py
```

The ML service will run on http://localhost:8001

## Step 5: Frontend Setup

```powershell
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create local environment file
Copy-Item .env.example .env

# Start the frontend development server
npm start
```

The frontend will run on http://localhost:3001

## Step 6: Verify Setup

1. **Backend Health Check**: Visit http://localhost:3000/api/health
2. **ML Service Health Check**: Visit http://localhost:8001/health
3. **Frontend**: Visit http://localhost:3001

## Environment Configuration

### Backend (.env)

```
NODE_ENV=development
PORT=3000
MONGODB_URI=mongodb://localhost:27017/aptamer_therapeutic
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
ML_SERVICE_URL=http://localhost:8001
```

### ML Service (.env)

```
ENVIRONMENT=development
HOST=0.0.0.0
PORT=8001
DATABASE_URL=mongodb://localhost:27017/aptamer_therapeutic
LOG_LEVEL=INFO
```

### Frontend (.env)

```
REACT_APP_API_URL=http://localhost:3000/api
REACT_APP_ML_SERVICE_URL=http://localhost:8001
```

## Quick Start Script

Run all services at once using the provided script:

```powershell
# Make sure you're in the project root
.\local-setup.bat
```

## Troubleshooting

### MongoDB Connection Issues

- Ensure MongoDB service is running: `Get-Service -Name MongoDB`
- Check MongoDB logs in: `C:\Program Files\MongoDB\Server\7.0\log\mongod.log`

### Port Conflicts

- Backend: Change PORT in backend/.env
- ML Service: Change PORT in ml-service/.env
- Frontend: Set PORT environment variable before starting

### Python Virtual Environment Issues

- Ensure Python is in your PATH
- Try using `python3` instead of `python`
- On some systems, use `py` instead of `python`

### Node.js Issues

- Verify Node.js version: `node --version`
- Clear npm cache: `npm cache clean --force`
- Delete node_modules and reinstall: `Remove-Item -Recurse -Force node_modules; npm install`

## Development Workflow

1. Start MongoDB service (usually automatic)
2. Start backend service: `cd backend && npm run dev`
3. Start ML service: `cd ml-service && .\venv\Scripts\Activate.ps1 && python main.py`
4. Start frontend: `cd frontend && npm start`

## API Testing

Use tools like Postman or curl to test the APIs:

```powershell
# Test backend health
curl http://localhost:3000/api/health

# Test ML service health
curl http://localhost:8001/health
```

## Next Steps

1. Review the API documentation in DEVELOPMENT.md
2. Test the patient registration and dosage prediction workflows
3. Customize the frontend components as needed
4. Add additional ML models and features
