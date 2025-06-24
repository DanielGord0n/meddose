# Aptamer Therapeutic Platform

AI-driven dosage recommendation system for personalized aptamer-based therapeutics.

## Overview

This platform provides personalized dosage recommendations for aptamer therapeutics using machine learning algorithms that analyze patient data, genetic markers, and therapeutic responses.

## Architecture

The system follows a microservices architecture with the following components:

- **Frontend**: React.js application with real-time updates
- **Backend API**: Node.js/Express REST API with authentication
- **ML Service**: Python-based machine learning service for dosage predictions
- **Notification Service**: Real-time notification system using WebSockets
- **Database**: MongoDB for data persistence
- **Cache**: Redis for caching and real-time features

## Features

- Patient profile management
- Genetic marker analysis
- AI-powered dosage recommendations
- Real-time monitoring and alerts
- Treatment history tracking
- Healthcare provider dashboard
- Secure data handling (HIPAA considerations)

## Getting Started

### Quick Start (Local Development - Simplified)

This is a **simplified version** designed for easy understanding and development:

1. **Prerequisites**: Install Node.js (v18+), Python (v3.9+), and MongoDB
2. **Setup**: Run `local-setup.bat` to install dependencies and create environment files
3. **Initialize Database**: Run `init-database.bat` to set up MongoDB with sample data
4. **Start Services**: Run `start-services.bat` to start all services
5. **Access**: Open http://localhost:3001 for the frontend

**Architecture Documentation:**

- [Simplified Architecture Guide](SIMPLIFIED_ARCHITECTURE.md) - Current simplified implementation
- [LOCAL_SETUP.md](LOCAL_SETUP.md) - Detailed local development setup
- [DEVELOPMENT.md](DEVELOPMENT.md) - Full architecture documentation

### Key Simplifications Made:

- **Frontend**: Single-page React app with local state (no complex routing/state management)
- **Authentication**: Simplified structure (can be added later)
- **Database**: No authentication required for local development
- **Dependencies**: Only essential packages included

### Docker Setup (Alternative)

If you prefer Docker:

### Prerequisites

- Docker and Docker Compose
- Node.js 18+ (for local development)
- Python 3.9+ (for ML service development)

### Quick Start

1. Clone the repository:

```bash
git clone <repository-url>
cd aptamer_therapeutic
```

2. Start all services with Docker Compose:

```bash
docker-compose up -d
```

3. Access the application:

- Frontend: http://localhost:3000
- Backend API: http://localhost:3001
- ML Service: http://localhost:8000
- Notifications: http://localhost:3002

### Development Setup

For local development without Docker:

1. Start MongoDB and Redis locally or use Docker:

```bash
docker-compose up -d mongodb redis
```

2. Start each service in development mode:

**Backend:**

```bash
cd backend
npm install
npm run dev
```

**Frontend:**

```bash
cd frontend
npm install
npm start
```

**ML Service:**

```bash
cd ml-service
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

**Notification Service:**

```bash
cd notification-service
npm install
npm run dev
```

## API Documentation

### Backend API Endpoints

- `GET /api/health` - Health check
- `POST /api/auth/login` - User authentication
- `GET /api/patients` - List patients
- `POST /api/patients` - Create patient
- `GET /api/patients/:id` - Get patient details
- `POST /api/dosage/recommend` - Get dosage recommendation
- `GET /api/treatments/:patientId` - Get treatment history

### ML Service Endpoints

- `GET /health` - Health check
- `POST /predict/dosage` - Predict optimal dosage
- `POST /analyze/genetics` - Analyze genetic markers
- `GET /models/status` - Model status and version

## Data Models

### Patient

```javascript
{
  _id: ObjectId,
  patientId: String,
  demographics: {
    age: Number,
    weight: Number,
    height: Number,
    gender: String
  },
  geneticMarkers: [String],
  medicalHistory: [Object],
  allergies: [String],
  currentMedications: [Object],
  createdAt: Date,
  updatedAt: Date
}
```

### Treatment

```javascript
{
  _id: ObjectId,
  patientId: String,
  aptamerType: String,
  recommendedDosage: Number,
  actualDosage: Number,
  response: Object,
  sideEffects: [String],
  effectiveness: Number,
  timestamp: Date
}
```

## Security

- JWT-based authentication
- Role-based access control
- Data encryption at rest
- HTTPS enforcement in production
- Input validation and sanitization
- Rate limiting

## Testing

Run tests for each service:

```bash
# Backend tests
cd backend && npm test

# Frontend tests
cd frontend && npm test

# ML Service tests
cd ml-service && python -m pytest

# Integration tests
npm run test:integration
```

## Deployment

### Production Deployment

1. Set production environment variables
2. Build production images:

```bash
docker-compose -f docker-compose.prod.yml build
```

3. Deploy to your preferred platform (AWS, Azure, GCP)

### Environment Variables

Create `.env` files for each service with appropriate values:

- `backend/.env`
- `frontend/.env`
- `ml-service/.env`
- `notification-service/.env`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, please contact [support@aptamer-therapeutics.com](mailto:support@aptamer-therapeutics.com)
