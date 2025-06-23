#!/bin/bash

# Aptamer Therapeutic Platform Setup Script
echo "🧬 Setting up Aptamer Therapeutic Platform..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    print_error "Docker is not installed. Please install Docker and try again."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    print_error "Docker Compose is not installed. Please install Docker Compose and try again."
    exit 1
fi

print_status "Docker and Docker Compose are available"

# Create environment files if they don't exist
print_status "Setting up environment files..."

if [ ! -f backend/.env ]; then
    cp backend/.env.example backend/.env
    print_success "Created backend/.env"
else
    print_warning "backend/.env already exists"
fi

if [ ! -f frontend/.env ]; then
    cp frontend/.env.example frontend/.env
    print_success "Created frontend/.env"
else
    print_warning "frontend/.env already exists"
fi

if [ ! -f ml-service/.env ]; then
    cp ml-service/.env.example ml-service/.env
    print_success "Created ml-service/.env"
else
    print_warning "ml-service/.env already exists"
fi

# Build and start services
print_status "Building and starting services..."

# Start database services first
print_status "Starting database services..."
docker-compose up -d mongodb redis

# Wait for databases to be ready
print_status "Waiting for databases to initialize..."
sleep 10

# Start all services
print_status "Starting all services..."
docker-compose up -d

# Wait for services to start
print_status "Waiting for services to start..."
sleep 30

# Check service health
print_status "Checking service health..."

# Check backend health
if curl -f http://localhost:3001/api/health > /dev/null 2>&1; then
    print_success "Backend API is healthy"
else
    print_warning "Backend API may not be ready yet"
fi

# Check ML service health
if curl -f http://localhost:8000/health > /dev/null 2>&1; then
    print_success "ML Service is healthy"
else
    print_warning "ML Service may not be ready yet"
fi

# Check frontend
if curl -f http://localhost:3000 > /dev/null 2>&1; then
    print_success "Frontend is accessible"
else
    print_warning "Frontend may not be ready yet"
fi

print_success "🎉 Aptamer Therapeutic Platform setup complete!"
echo ""
echo "📱 Access the application:"
echo "   Frontend: http://localhost:3000"
echo "   Backend API: http://localhost:3001"
echo "   ML Service: http://localhost:8000"
echo "   API Docs: http://localhost:8000/docs"
echo ""
echo "🔐 Default login credentials:"
echo "   Admin: admin@aptamer-therapeutics.com / admin123"
echo "   Doctor: doctor@aptamer-therapeutics.com / doctor123"
echo ""
echo "📋 Useful commands:"
echo "   View logs: docker-compose logs -f"
echo "   Stop services: docker-compose down"
echo "   Rebuild: docker-compose build"
echo ""
print_status "Happy coding! 🧬"
