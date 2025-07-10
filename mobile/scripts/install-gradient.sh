#!/bin/bash

echo "Installing expo-linear-gradient for enhanced UI..."
echo "=================================================="

# Navigate to mobile directory
cd mobile

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "Error: package.json not found. Make sure you're in the project root."
    exit 1
fi

# Install expo-linear-gradient
echo "Installing expo-linear-gradient..."
npx expo install expo-linear-gradient

# Clear cache and restart
echo "Clearing cache..."
rm -rf .expo
rm -rf node_modules/.cache

echo "Installation complete."
echo ""
echo "Now you can update App.tsx to use LinearGradient instead of SimpleGradient."
echo "Run 'npx expo start --clear' to see the enhanced UI with gradients."
