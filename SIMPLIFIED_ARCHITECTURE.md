# Simplified Architecture Guide

## Current Implementation Status

The Aptamer Therapeutic Platform has been simplified to focus on core functionality and easy understanding. Here's what we have implemented:

## 🏗️ Architecture Overview

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Frontend      │    │    Backend       │    │   ML Service   │
│   React App     ├────┤  Node.js/Express ├────┤  Python/FastAPI │
│   Port: 3001    │    │    Port: 3000    │    │   Port: 8001    │
└─────────────────┘    └──────────────────┘    └─────────────────┘
                                │
                                │
                        ┌──────────────────┐
                        │    MongoDB       │
                        │  Database        │
                        │  Port: 27017     │
                        └──────────────────┘
```

## 📁 Current File Structure

```
aptamer_therapeutic/
├── frontend/
│   ├── src/
│   │   ├── App.js                 # Main React component (simplified)
│   │   ├── index.js               # Entry point (simplified)
│   │   └── services/
│   │       └── apiService.js      # API communication layer
│   ├── package.json               # Essential dependencies only
│   └── .env.example              # Frontend environment config
├── backend/
│   ├── src/
│   │   ├── server.js             # Express server
│   │   ├── models/               # Mongoose data models
│   │   ├── routes/               # API endpoints
│   │   └── config/               # Database configuration
│   ├── package.json              # Backend dependencies
│   └── .env.example             # Backend environment config
├── ml-service/
│   ├── main.py                   # FastAPI application
│   ├── app/                      # ML service modules
│   ├── requirements.txt          # Python dependencies
│   └── .env.example             # ML service environment config
└── database/
    └── init/                     # MongoDB initialization scripts
```

## 🎯 What's Been Simplified

### Frontend (React)

- **Single Page Application**: No complex routing, everything in one view
- **Material-UI Components**: Clean, professional interface
- **Local State Management**: Using React useState (no Redux/Context complexity)
- **Simple API Integration**: Basic fetch calls to backend

### Backend (Node.js/Express)

- **RESTful API**: Clear endpoints for patients, dosage, treatments
- **MongoDB Integration**: Mongoose models for data persistence
- **Basic Authentication Structure**: JWT token system (can be added later)
- **Health Check Endpoints**: Easy monitoring

### ML Service (Python/FastAPI)

- **FastAPI Framework**: Modern, fast Python web framework
- **Health Check**: Basic service monitoring
- **Dosage Calculation**: Placeholder algorithms ready for ML models
- **Genetic Analysis**: Structure for future ML implementation

### Database (MongoDB)

- **Simple Schema**: User, Patient, Treatment models
- **Sample Data**: Pre-loaded test data for development
- **No Authentication**: Simplified for local development

## 🚀 How to Run

1. **Quick Setup**: Run `local-setup.bat`
2. **Initialize Database**: Run `init-database.bat`
3. **Start Services**: Run `start-services.bat`
4. **Check Health**: Run `health-check.bat`

## 📱 Current Features

### Patient Management

- Add new patients with basic information
- Store genetic markers
- Calculate simple dosage recommendations

### Dosage Calculation

- Weight-based calculation (placeholder)
- Genetic marker consideration
- Real-time updates

### Architecture Display

- Shows current service status
- Displays technology stack
- Provides service URLs

## 🔧 Development Workflow

### Frontend Development

```bash
cd frontend
npm start          # Starts development server on port 3001
```

### Backend Development

```bash
cd backend
npm run dev        # Starts server with nodemon on port 3000
```

### ML Service Development

```bash
cd ml-service
python main.py     # Starts FastAPI server on port 8001
```

## 🌐 API Endpoints

### Backend (Port 3000)

- `GET /api/health` - Service health check
- `GET /api/patients` - List all patients
- `POST /api/patients` - Create new patient
- `POST /api/dosage/calculate` - Calculate dosage

### ML Service (Port 8001)

- `GET /health` - Service health check
- `POST /predict-dosage` - ML-based dosage prediction
- `POST /analyze-genetics` - Genetic marker analysis

## 📋 Next Steps for Enhancement

### Phase 1: Core Functionality

1. Connect frontend to backend API
2. Implement patient CRUD operations
3. Add basic dosage calculation

### Phase 2: ML Integration

1. Connect ML service to backend
2. Implement real genetic analysis
3. Add treatment tracking

### Phase 3: Advanced Features

1. User authentication and authorization
2. Real-time notifications
3. Advanced analytics dashboard

## 🧪 Testing

### Sample Data

- Admin user: `admin@aptamer-therapeutics.com` / `admin123`
- Doctor user: `doctor@aptamer-therapeutics.com` / `doctor123`
- Sample patients with genetic markers

### Manual Testing

1. Add a patient through the frontend form
2. View calculated dosage recommendations
3. Check service communication through browser network tab

## 🐛 Troubleshooting

### Common Issues

1. **Port conflicts**: Change ports in `.env` files
2. **MongoDB not running**: Run `net start MongoDB`
3. **Dependencies missing**: Run `local-setup.bat` again
4. **Service not responding**: Check `health-check.bat`

## 📖 Architecture Principles

1. **Simplicity First**: Easy to understand and modify
2. **Modular Design**: Each service has clear responsibilities
3. **Scalable Structure**: Ready for future enhancements
4. **Local Development**: No complex deployment requirements
5. **Technology Alignment**: Following the solution architecture document

This simplified version provides a solid foundation that follows the architectural principles while remaining easy to understand and extend.
