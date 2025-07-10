# PowerShell version for Windows users
Write-Host "Installing expo-linear-gradient for enhanced UI..." -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan

# Navigate to mobile directory
Set-Location mobile

# Check if we're in the right directory
if (-not (Test-Path "package.json")) {
    Write-Host "Error: package.json not found. Make sure you're in the project root." -ForegroundColor Red
    exit 1
}

# Install expo-linear-gradient
Write-Host "Installing expo-linear-gradient..." -ForegroundColor Yellow
npx expo install expo-linear-gradient

# Clear cache
Write-Host "Clearing cache..." -ForegroundColor Yellow
Remove-Item -Recurse -Force .expo -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force node_modules/.cache -ErrorAction SilentlyContinue

Write-Host "Installation complete!" -ForegroundColor Green
Write-Host ""
Write-Host "Now you can update App.tsx to use LinearGradient instead of SimpleGradient." -ForegroundColor Cyan
Write-Host "Run the script again with '-clear' to see the enhanced UI with gradients." -ForegroundColor Cyan
