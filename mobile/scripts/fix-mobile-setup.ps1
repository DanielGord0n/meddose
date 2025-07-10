Write-Host "Fixing Mobile App Setup..." -ForegroundColor Green

# Navigate to mobile directory
Set-Location mobile

# Stop any running Metro processes
Write-Host "Stopping any running Metro processes..." -ForegroundColor Yellow
Get-Process -Name "node" -ErrorAction SilentlyContinue | Where-Object { $_.CommandLine -like "*metro*" } | Stop-Process -Force -ErrorAction SilentlyContinue

# Clear all caches and node_modules
Write-Host "Cleaning up completely..." -ForegroundColor Yellow
if (Test-Path "node_modules") { Remove-Item -Recurse -Force "node_modules" }
if (Test-Path ".expo") { Remove-Item -Recurse -Force ".expo" }
if (Test-Path ".expo-shared") { Remove-Item -Recurse -Force ".expo-shared" }
if (Test-Path "package-lock.json") { Remove-Item -Force "package-lock.json" }
if (Test-Path "yarn.lock") { Remove-Item -Force "yarn.lock" }

# Install dependencies fresh
Write-Host "Installing dependencies..." -ForegroundColor Yellow
npm install

# Clear Metro cache and start fresh
Write-Host "Starting app with clean cache..." -ForegroundColor Green
npx expo start --clear

Write-Host "Mobile app setup complete!" -ForegroundColor Green
Write-Host "The app should now be running without errors." -ForegroundColor Cyan
