#!/bin/bash

echo "Starting APTAMER Medical App..."
echo "================================="

# Navigate to mobile directory
cd mobile

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "Error: package.json not found. Make sure you're in the project root."
    exit 1
fi

# Clear cache and start
echo "Clearing cache..."
rm -rf .expo
rm -rf node_modules/.cache

echo "Starting Expo development server..."
npx expo start --clear

echo "App should be starting now."
echo "Scan the QR code with Expo Go app on your phone"
echo "Or press 'w' to open in web browser"
