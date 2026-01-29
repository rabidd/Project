# Quick Start Guide

## ⚡ First Time Setup

### Step 1: Install Node.js

1. Go to https://nodejs.org
2. Download the **LTS version** (Long Term Support)
3. Run the installer
4. Follow the installation wizard (use default settings)
5. **Restart your computer** after installation (important!)

### Step 2: Fix PowerShell Execution Policy

If you get "running scripts is disabled" error, run this once:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Step 3: Fix Node.js PATH (if needed)

If you get "node is not recognized" error even after installing Node.js:

**Option A: Quick Fix (Current Session Only)**
```powershell
$env:Path += ";C:\Program Files\nodejs\"
```

**Option B: Permanent Fix**
```powershell
[Environment]::SetEnvironmentVariable("Path", $env:Path + ";C:\Program Files\nodejs\", [EnvironmentVariableTarget]::User)
```

Then **close and reopen PowerShell**.

### Step 4: Verify Installation

Open PowerShell and run:

```powershell
node --version
npm --version
```

You should see version numbers like `v24.x.x` and `11.x.x`.

### Step 5: Install Dependencies

Navigate to the project folder and install dependencies:

```powershell
cd c:\Project
npm install
```

This will download Express and CORS packages (~5MB).

### Step 6: Start the Server

```powershell
npm start
```

You should see:

```
╔═══════════════════════════════════════════╗
║  Budget Distribution App Server Running   ║
╠═══════════════════════════════════════════╣
║  URL: http://localhost:3000               ║
║  Data File: calculations.json             ║
╚═══════════════════════════════════════════╝
```

### Step 7: Open the Application

Open your web browser and go to:

```
http://localhost:3000
```

## 🎯 Daily Usage

After initial setup, you have **3 options** to start the server:

### Option 1: Quick Start Script (Easiest!) ⭐

```powershell
.\start-server.ps1
```

This script automatically:
- Checks if Node.js is available
- Adds Node.js to PATH if needed
- Installs dependencies if missing
- Starts the server

### Option 2: Using npm

```powershell
cd c:\Project
npm start
```

### Option 3: Direct node command

```powershell
node server.js
```

Then open http://localhost:3000 in your browser.

## 🛑 Stop the Server

Press `Ctrl+C` in the PowerShell window.

## ❓ Troubleshooting

### "npm is not recognized" or "node is not recognized"

**Solution 1: Restart Everything**
1. Close all PowerShell windows
2. Restart your computer
3. Open new PowerShell window
4. Try again

**Solution 2: Add to PATH Manually**
```powershell
$env:Path += ";C:\Program Files\nodejs\"
```
For permanent fix, close and reopen PowerShell, then run:
```powershell
[Environment]::SetEnvironmentVariable("Path", $env:Path + ";C:\Program Files\nodejs\", [EnvironmentVariableTarget]::User)
```

**Solution 3: Use Full Path**
```powershell
& "C:\Program Files\nodejs\node.exe" server.js
```

### "running scripts is disabled"
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Port 3000 already in use
- Another app is using port 3000
- Stop that app or change port in server.js

### Cannot find module 'express'
- Dependencies not installed
- Run `npm install`

### Data not saving
- Check if `data/` folder exists
- Server creates it automatically on first run

## 📚 Next Steps

- Read `PROJECT_OVERVIEW.md` for architecture details
- Read `STRUCTURE.md` for file organization
- Check `instructions/main.agent.md` for workflows
- Explore `.github/` for Copilot integration

## 🎉 You're Ready!

Start creating budget calculations and distributing your budgets!
