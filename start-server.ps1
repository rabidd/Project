# Budget Distribution App - Start Server
Write-Host ""
Write-Host "================================================" -ForegroundColor Cyan
Write-Host "  Budget Distribution App - Starting Server" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""

# Check if node is available
try {
    $nodeVersion = node --version 2>$null
    Write-Host "[OK] Node.js version: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "[ERROR] Node.js is not found!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Adding Node.js to PATH for this session..." -ForegroundColor Yellow
    $env:Path += ";C:\Program Files\nodejs\"
    
    try {
        $nodeVersion = node --version 2>$null
        Write-Host "[OK] Node.js is now available: $nodeVersion" -ForegroundColor Green
    } catch {
        Write-Host "[ERROR] Could not find Node.js at C:\Program Files\nodejs\" -ForegroundColor Red
        Write-Host "Please install Node.js from https://nodejs.org" -ForegroundColor Yellow
        Read-Host "Press Enter to exit"
        exit 1
    }
}

# Set execution policy if needed
$policy = Get-ExecutionPolicy -Scope CurrentUser
if ($policy -eq "Restricted") {
    Write-Host "[INFO] Enabling script execution..." -ForegroundColor Yellow
    Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser -Force
}

# Check if dependencies are installed
if (-not (Test-Path "node_modules")) {
    Write-Host "[INFO] Installing dependencies..." -ForegroundColor Yellow
    npm install
    Write-Host ""
}

# Start the server
Write-Host "[INFO] Starting server..." -ForegroundColor Green
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""
npm start
