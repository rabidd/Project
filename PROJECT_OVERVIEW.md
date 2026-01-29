# Budget Distribution Application - Project Overview

## 🎯 Purpose

A simple web application for distributing budgets across multiple items with custom attributes, using local JSON file storage.

## 🏗️ Architecture

### Three-Tier Structure

1. **Frontend** (public/)
   - Static HTML/CSS/JavaScript files
   - Single-page application with two views
   - Communicates with backend via REST API

2. **Backend** (server.js)
   - Node.js + Express server
   - RESTful API endpoints
   - File-based data persistence

3. **Data Layer** (data/)
   - JSON file storage
   - No database required
   - Human-readable format

## 📂 Folder Structure

```
c:\Project\
├── server.js                    # Backend API server
├── package.json                 # Node.js project config
├── README.md                    # User documentation
├── .gitignore                   # Git ignore rules
│
├── data/                        # Data storage
│   └── calculations.json        # All calculations (auto-created)
│
├── public/                      # Frontend files
│   ├── index.html              # Main page (list view)
│   ├── calculation.html        # Detail page (edit view)
│   ├── app.js                  # Main page logic
│   ├── calculation.js          # Detail page logic
│   └── styles.css              # All styling
│
├── instructions/                # Instruction-based docs
│   ├── main.agent.md           # Instruction catalog
│   ├── create-calculation.agent.md
│   ├── add-budget-item.agent.md
│   ├── manage-attributes.agent.md
│   ├── export-import-data.agent.md
│   └── setup-project.agent.md
│
├── .github/                     # GitHub Copilot integration
│   ├── copilot-instructions.md # Entry point
│   └── prompts/                # Workflow prompts
│       ├── to-create-calculation.prompt.md
│       ├── to-add-budget-item.prompt.md
│       ├── to-manage-attributes.prompt.md
│       ├── to-export-import-data.prompt.md
│       └── to-setup-project.prompt.md
│
└── .vscode/                     # VSCode settings
    └── settings.json           # Copilot configuration
```

## 🔄 Data Flow

1. User interacts with frontend (HTML/JavaScript)
2. Frontend makes API calls to backend (fetch requests)
3. Backend processes request and reads/writes JSON file
4. Backend sends response to frontend
5. Frontend updates UI with new data

## 🔑 Key Features

- **Create/Read/Update/Delete** calculations
- **Budget distribution** across multiple items
- **Custom attributes** for each item (flexible metadata)
- **Export/Import** functionality for backup
- **Real-time calculations** (total, distributed, remaining)
- **Persistent storage** in local JSON file
- **No database** required

## 🛠️ Technology Stack

- **Backend**: Node.js, Express.js
- **Frontend**: Vanilla JavaScript (no frameworks)
- **Styling**: Custom CSS with gradient design
- **Storage**: File system (JSON)
- **API**: RESTful architecture

## 📋 Data Model

```json
{
  "id": "1706400000000",
  "name": "Q1 Marketing Budget",
  "totalBudget": 50000,
  "items": [
    {
      "name": "Social Media Ads",
      "amount": 15000,
      "attributes": [
        {"name": "Department", "value": "Marketing"},
        {"name": "Priority", "value": "High"}
      ]
    }
  ],
  "createdAt": "2026-01-28T10:00:00.000Z",
  "updatedAt": "2026-01-28T10:30:00.000Z"
}
```

## 🚀 Running the Application

1. Install Node.js
2. Run `npm install` (one-time setup)
3. Run `npm start` to start server
4. Open browser to `http://localhost:3000`

## 📚 Instruction System

This project follows an **instruction-based architecture**:

- **IDE-agnostic**: Instructions work with any IDE/agent system
- **Modular**: One workflow per instruction file
- **Maintainable**: Easy to update and extend
- **Reusable**: Instructions can be shared across projects

### How It Works

1. `.github/copilot-instructions.md` loads on every prompt
2. Points to `instructions/main.agent.md` (catalog)
3. Specific prompts in `.github/prompts/` trigger workflows
4. Each workflow references its instruction file

## 🎯 Design Principles

- **Simplicity**: No complex frameworks or databases
- **Transparency**: Data stored in readable JSON format
- **Flexibility**: Custom attributes for any use case
- **Portability**: Easy to backup, share, and migrate
- **Maintainability**: Clear separation of concerns
- **Extensibility**: Easy to add new features

## 🔮 Future Enhancements

- Search and filter calculations
- Sort items by various criteria
- Duplicate calculations
- Templates for common budget types
- Charts and visualizations
- Multi-currency support
- User authentication
- Collaborative editing
- Database migration option
