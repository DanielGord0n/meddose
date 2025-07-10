# PowerShell version for Windows users
Write-Host "Starting APTAMER Medical App..." -ForegroundColor Cyan
Write-Host "=================================" -ForegroundColor Cyan

# Navigate to mobile directory
Set-Location mobile

# Check if we're in the right directory
if (-not (Test-Path "package.json")) {
    Write-Host "Error: package.json not found. Make sure you're in the project root." -ForegroundColor Red
    exit 1
}

# Clear cache and start
Write-Host "Clearing cache..." -ForegroundColor Yellow
Remove-Item -Recurse -Force .expo -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force node_modules/.cache -ErrorAction SilentlyContinue

Write-Host "Starting Expo development server..." -ForegroundColor Yellow
npx expo start --clear

Write-Host "App should be starting now." -ForegroundColor Green
Write-Host "Scan the QR code with Expo Go app on your phone." -ForegroundColor Cyan
Write-Host "Or press 'w' to open in web browser." -ForegroundColor Cyan
