#!/bin/bash
# Script to update the API URL with current IP address

# Get current IP address
CURRENT_IP=$(ifconfig | grep "inet " | grep -v 127.0.0.1 | awk '{print $2}' | head -n1)

echo "Current IP: $CURRENT_IP"

# Update the auth.ts file
sed -i '' "s/http:\/\/[0-9]*\.[0-9]*\.[0-9]*\.[0-9]*:3001\/api/http:\/\/$CURRENT_IP:3001\/api/g" mobile/src/utils/auth.ts

echo "Updated API URL to: http://$CURRENT_IP:3001/api"
echo "Restart the mobile app to apply changes."
