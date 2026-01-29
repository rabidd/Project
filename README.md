# Budget Distribution App

A simple budget distribution application that stores data in a local JSON file.

## 📋 Features

- Create and manage budget calculations
- Distribute budget across multiple items
- Add custom attributes to each item
- All data stored in `calculations.json` file
- Automatic save to local file system

## 🚀 Installation & Setup

### Prerequisites
- Node.js installed on your computer (download from https://nodejs.org)

### Steps to Run

1. **Install Dependencies**
   Open PowerShell in the project folder and run:
   ```powershell
   npm install
   ```

2. **Start the Server**
   ```powershell
   npm start
   ```

3. **Open the Application**
   Open your browser and go to:
   ```
   http://localhost:3000
   ```

## 💾 Data Storage

All your calculations are automatically saved to `data/calculations.json` in the project folder.

- **File Location**: `c:\Project\data\calculations.json`
- **Format**: JSON array of calculation objects
- **Auto-save**: Data is saved immediately when you click "Save Calculation"

## 📁 File Structure

```
c:\Project\
├── server.js                 # Backend server (handles file operations)
├── package.json             # Node.js dependencies
├── README.md                # This file
├── data/
│   └── calculations.json    # Your data file (auto-created)
├── public/
│   ├── index.html          # Main page
│   ├── calculation.html    # Calculation detail page
│   ├── app.js             # Main page logic
│   ├── calculation.js     # Calculation page logic
│   └── styles.css         # Styling
├── instructions/
│   ├── main.agent.md                  # Instruction catalog
│   ├── create-calculation.agent.md    # Create calculation instructions
│   ├── add-budget-item.agent.md       # Add budget item instructions
│   ├── manage-attributes.agent.md     # Manage attributes instructions
│   ├── export-import-data.agent.md    # Export/import instructions
│   └── setup-project.agent.md         # Setup instructions
├── .github/
│   ├── copilot-instructions.md        # GitHub Copilot entry point
│   └── prompts/                       # GitHub Copilot prompts
└── .vscode/
    └── settings.json                  # VSCode settings
```

## 🔧 How It Works

1. **Backend Server** (server.js) runs on port 3000
2. **Frontend** (in public/ folder) communicates with the server via API
3. **Server** reads/writes to `data/calculations.json` file
4. **Data persists** between sessions in the JSON file

## 📝 API Endpoints

- `GET /api/calculations` - Get all calculations
- `GET /api/calculations/:id` - Get single calculation
- `POST /api/calculations` - Create new calculation
- `PUT /api/calculations/:id` - Update calculation
- `DELETE /api/calculations/:id` - Delete calculation

## 🛑 Stopping the Server

Press `Ctrl+C` in the PowerShell window where the server is running.

## 📤 Backup Your Data

Simply copy the `data/calculations.json` file to backup your data.

To restore: replace the file and restart the server.

## 📚 Instructions & Documentation

The project follows an instruction-based architecture:

- All instructions are in `instructions/` folder
- Each workflow has its own `.agent.md` file
- `main.agent.md` is the central catalog
- GitHub Copilot integration via `.github/` folder
- VSCode settings in `.vscode/settings.json`

For detailed workflows, see individual instruction files in the `instructions/` folder.
