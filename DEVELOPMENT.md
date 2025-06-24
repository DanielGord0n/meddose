# Development Guide

## Project Structure

```
aptamer_therapeutic/
├── backend/                 # Node.js/Express API
│   ├── src/
│   │   ├── config/         # Database and app configuration
│   │   ├── models/         # Mongoose models
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Custom middleware
│   │   ├── utils/          # Utility functions
│   │   └── server.js       # Main server file
│   ├── logs/               # Log files
│   ├── package.json        # Dependencies
│   └── Dockerfile          # Docker configuration
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── contexts/       # React contexts
│   │   ├── hooks/          # Custom hooks
│   │   ├── services/       # API services
│   │   └── utils/          # Utility functions
│   ├── public/             # Static assets
│   ├── package.json        # Dependencies
│   └── Dockerfile          # Docker configuration
├── ml-service/             # Python ML service
│   ├── app/
│   │   ├── core/           # Core configuration
│   │   ├── models/         # Pydantic models
│   │   ├── routers/        # FastAPI routes
│   │   └── services/       # ML logic
│   ├── logs/               # Log files
│   ├── models/             # Trained ML models
│   ├── requirements.txt    # Python dependencies
│   └── Dockerfile          # Docker configuration
├── notification-service/   # Real-time notifications
├── database/               # Database initialization
│   └── init/               # MongoDB init scripts
├── docker-compose.yml      # Docker Compose configuration
└── README.md               # Project documentation
```

## Development Setup

### Prerequisites

- Docker Desktop
- Node.js 18+ (for local development)
- Python 3.9+ (for ML service development)
- Git

### Quick Start

1. **Clone and setup:**

   ```bash
   git clone <repository-url>
   cd aptamer_therapeutic

   # Windows
   setup.bat

   # Linux/Mac
   chmod +x setup.sh
   ./setup.sh
   ```

2. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001
   - ML Service: http://localhost:8000

### Local Development

For development without Docker:

1. **Start databases:**

   ```bash
   docker-compose up -d mongodb redis
   ```

2. **Backend development:**

   ```bash
   cd backend
   npm install
   cp .env.example .env
   npm run dev
   ```

3. **Frontend development:**

   ```bash
   cd frontend
   npm install
   cp .env.example .env
   npm start
   ```

4. **ML Service development:**
   ```bash
   cd ml-service
   pip install -r requirements.txt
   cp .env.example .env
   uvicorn main:app --reload --port 8000
   ```

## API Documentation

### Backend API

**Authentication:**

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user

**Patients:**

- `GET /api/patients` - List patients
- `POST /api/patients` - Create patient
- `GET /api/patients/:id` - Get patient details
- `PUT /api/patients/:id` - Update patient

**Dosage:**

- `POST /api/dosage/recommend` - Get dosage recommendation
- `GET /api/dosage/history/:patientId` - Get dosage history

**Treatments:**

- `GET /api/treatments/:patientId` - Get treatments for patient
- `PUT /api/treatments/:id/status` - Update treatment status

### ML Service API

**Health:**

- `GET /health` - Health check
- `GET /health/detailed` - Detailed health check

**Prediction:**

- `POST /predict/dosage` - Predict optimal dosage
- `POST /predict/dosage/batch` - Batch dosage prediction

**Analysis:**

- `POST /analyze/genetics` - Genetic compatibility analysis

**Models:**

- `GET /models/status` - Model status information
- `GET /models/performance` - Model performance metrics

## Data Models

### Patient Schema

```javascript
{
  patientId: String,
  demographics: {
    firstName: String,
    lastName: String,
    age: Number,
    weight: Number,
    height: Number,
    gender: String,
    bloodType: String
  },
  geneticMarkers: [{
    gene: String,
    variant: String,
    significance: String,
    impact: String
  }],
  medicalHistory: [Object],
  allergies: [Object],
  currentMedications: [Object],
  assignedPhysician: ObjectId
}
```

### Treatment Schema

```javascript
{
  treatmentId: String,
  patientId: String,
  aptamerInfo: {
    type: String,
    name: String,
    sequence: String,
    targetProtein: String
  },
  dosageRecommendation: {
    algorithm: String,
    recommendedDose: Object,
    frequency: String,
    confidence: Number
  },
  actualTreatment: Object,
  outcomes: Object,
  status: String
}
```

## Testing

### Backend Tests

```bash
cd backend
npm test
npm run test:watch
```

### Frontend Tests

```bash
cd frontend
npm test
npm run test:coverage
```

### ML Service Tests

```bash
cd ml-service
python -m pytest
python -m pytest --cov=app
```

## Deployment

### Production Build

```bash
docker-compose -f docker-compose.prod.yml build
docker-compose -f docker-compose.prod.yml up -d
```

### Environment Variables

**Backend (.env):**

```
NODE_ENV=production
MONGODB_URI=mongodb://username:password@host:port/database
REDIS_URL=redis://host:port
JWT_SECRET=your_secure_jwt_secret
```

**Frontend (.env):**

```
REACT_APP_API_URL=https://your-api-domain.com
REACT_APP_WS_URL=wss://your-api-domain.com
```

**ML Service (.env):**

```
ENVIRONMENT=production
MONGODB_URI=mongodb://username:password@host:port/database
MODEL_PATH=/app/models
```

## Monitoring and Logging

### Log Locations

- Backend: `backend/logs/`
- ML Service: `ml-service/logs/`
- Docker logs: `docker-compose logs`

### Health Checks

- Backend: `GET /api/health`
- ML Service: `GET /health`
- Database: `GET /api/health/db`

### Metrics

Access application metrics at:

- Backend API performance
- ML model accuracy and latency
- Database query performance
- Real-time connection status

## Security Considerations

### Authentication

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control

### Data Protection

- Input validation and sanitization
- Rate limiting
- CORS configuration
- HTTPS enforcement in production

### HIPAA Compliance

- Encrypted data storage
- Audit logging
- Access controls
- Data retention policies

## Troubleshooting

### Common Issues

1. **Database Connection Failed:**

   ```bash
   docker-compose restart mongodb
   ```

2. **ML Service Not Responding:**

   ```bash
   docker-compose logs ml-service
   docker-compose restart ml-service
   ```

3. **Frontend Build Errors:**

   ```bash
   cd frontend
   rm -rf node_modules package-lock.json
   npm install
   ```

4. **Port Conflicts:**
   - Check if ports 3000, 3001, 8000, 27017, 6379 are available
   - Modify docker-compose.yml port mappings if needed

### Debug Mode

Enable debug logging:

```bash
# Backend
LOG_LEVEL=debug docker-compose up backend

# ML Service
LOG_LEVEL=DEBUG docker-compose up ml-service
```

## Contributing

1. Create a feature branch
2. Make your changes
3. Add tests
4. Update documentation
5. Submit a pull request

### Code Style

- Backend: ESLint configuration
- Frontend: Prettier + ESLint
- ML Service: Black + flake8
- Commit messages: Conventional Commits

## Support

For technical support:

- Create an issue in the repository
- Check the troubleshooting guide
- Review application logs
- Contact the development team
