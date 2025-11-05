#!/bin/bash

# Create a simple SVG logo and convert it
cat > temp_logo.svg << 'SVGEOF'
<svg width="532" height="532" xmlns="http://www.w3.org/2000/svg">
  <rect width="532" height="532" fill="#4CAFAA"/>
  <text x="266" y="266" font-family="Arial, sans-serif" font-size="60" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="middle">MedDose</text>
</svg>
SVGEOF

# Check if we can convert SVG to PNG
if command -v rsvg-convert &> /dev/null; then
    rsvg-convert temp_logo.svg -o aptamer-logo-removebg-preview-1.png
    rsvg-convert temp_logo.svg -o aptamer-logo-2-removebg-preview-1-2.png
    echo "Logos created with rsvg-convert"
elif command -v qlmanage &> /dev/null; then
    # Use qlmanage (macOS Quick Look) as fallback
    cp temp_logo.svg aptamer-logo-removebg-preview-1.svg
    cp temp_logo.svg aptamer-logo-2-removebg-preview-1-2.svg
    echo "SVG logos created (React Native can render SVG)"
else
    echo "Using generic icon as placeholder"
    cp icon.png aptamer-logo-removebg-preview-1.png
    cp icon.png aptamer-logo-2-removebg-preview-1-2.png
fi

rm -f temp_logo.svg
