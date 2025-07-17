#!/bin/bash

echo "Starting Aptamer Backend Server..."
echo "==============================="

# Check if we're in the right directory
if [ ! -f "backend/package.json" ]; then
    echo "Error: Please run this script from the root directory of the project"
    exit 1
fi

# Check if .env file exists
if [ ! -f ".env" ]; then
    echo "Error: .env file not found in root directory"
    echo "Please create .env file with MONGO_URI, JWT_SECRET, and PORT"
    exit 1
fi

# Navigate to backend directory
cd backend

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "Installing backend dependencies..."
    npm install
fi

# Start the server
echo "Starting server on port 5000..."
npm run dev
