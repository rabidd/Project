@echo off
echo.
echo ================================================
echo   Budget Distribution App - Starting Server
echo ================================================
echo.

REM Check if node is available
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not found in PATH!
    echo.
    echo Please add Node.js to your PATH:
    echo 1. Close this window
    echo 2. Open PowerShell as Administrator
    echo 3. Run: [Environment]::SetEnvironmentVariable^("Path", $env:Path + ";C:\Program Files\nodejs\", [EnvironmentVariableTarget]::Machine^)
    echo 4. Restart this script
    echo.
    pause
    exit /b 1
)

REM Check if dependencies are installed
if not exist "node_modules" (
    echo [INFO] Installing dependencies...
    call npm install
    echo.
)

REM Start the server
echo [INFO] Starting server...
echo.
call npm start
