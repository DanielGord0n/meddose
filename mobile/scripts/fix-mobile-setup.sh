#!/bin/bash

echo "Fixing Mobile App Setup..."

# Navigate to mobile directory
cd mobile || exit

# Stop any running Metro processes
echo "Stopping any running Metro processes..."
pkill -f "metro" || true

# Clear all caches and node_modules
echo "Cleaning up completely..."
rm -rf node_modules
rm -rf .expo
rm -rf .expo-shared
rm -f package-lock.json
rm -f yarn.lock

# Install dependencies fresh
echo "Installing dependencies..."
npm install

# Clear Metro cache and start fresh
echo "Starting app with clean cache..."
npx expo start --clear

echo "Mobile app setup complete!"
echo "The app should now be running without errors."
