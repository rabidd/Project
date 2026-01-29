# Project Structure

```
c:\Project\
│
├── 📄 server.js                           # Backend server (Express.js)
├── 📄 package.json                        # Node.js dependencies
├── 📄 README.md                           # User guide
├── 📄 PROJECT_OVERVIEW.md                 # Architecture documentation
├── 📄 .gitignore                          # Git ignore rules
│
├── 📁 data/                               # Data storage layer
│   └── 📄 calculations.json               # All calculations (JSON format)
│
├── 📁 public/                             # Frontend (client-side)
│   ├── 📄 index.html                      # Main page - calculations list
│   ├── 📄 calculation.html                # Detail page - edit calculation
│   ├── 📄 app.js                          # Main page JavaScript
│   ├── 📄 calculation.js                  # Detail page JavaScript
│   └── 📄 styles.css                      # All CSS styling
│
├── 📁 instructions/                       # Instruction-based documentation
│   ├── 📄 main.agent.md                   # Central catalog of instructions
│   ├── 📄 create-calculation.agent.md     # How to create calculations
│   ├── 📄 add-budget-item.agent.md        # How to add budget items
│   ├── 📄 manage-attributes.agent.md      # How to manage attributes
│   ├── 📄 export-import-data.agent.md     # How to export/import data
│   └── 📄 setup-project.agent.md          # How to setup and run project
│
├── 📁 .github/                            # GitHub Copilot integration
│   ├── 📄 copilot-instructions.md         # Copilot entry point
│   └── 📁 prompts/                        # Workflow-specific prompts
│       ├── 📄 to-create-calculation.prompt.md
│       ├── 📄 to-add-budget-item.prompt.md
│       ├── 📄 to-manage-attributes.prompt.md
│       ├── 📄 to-export-import-data.prompt.md
│       └── 📄 to-setup-project.prompt.md
│
└── 📁 .vscode/                            # VSCode configuration
    └── 📄 settings.json                   # Copilot settings
```

## 📊 Layer Breakdown

### 🎨 Frontend Layer (public/)
- **Purpose**: User interface and client-side logic
- **Technology**: HTML5, CSS3, Vanilla JavaScript
- **Files**: 5 files (2 HTML, 2 JS, 1 CSS)

### 🔧 Backend Layer (root)
- **Purpose**: API server and business logic
- **Technology**: Node.js + Express.js
- **Files**: server.js

### 💾 Data Layer (data/)
- **Purpose**: Persistent storage
- **Technology**: JSON file system
- **Files**: calculations.json

### 📚 Documentation Layer (instructions/ + .github/)
- **Purpose**: Instruction-based architecture
- **Technology**: Markdown files
- **Files**: 6 instruction files + 5 prompt files

## 🔄 Request Flow

```
Browser
   ↓
public/index.html or public/calculation.html
   ↓
public/app.js or public/calculation.js
   ↓
HTTP Request (fetch API)
   ↓
server.js (Express routes)
   ↓
data/calculations.json (File I/O)
   ↓
HTTP Response (JSON)
   ↓
Frontend updates UI
```

## 🎯 Key Characteristics

✅ **Simple** - No complex build tools or frameworks  
✅ **Portable** - Just copy the folder  
✅ **Maintainable** - Clear separation of concerns  
✅ **Documented** - Instruction-based architecture  
✅ **Extensible** - Easy to add new features  
✅ **IDE-Agnostic** - Works with any editor  

## 📏 Project Size

- **Total Files**: ~20 files (excluding node_modules)
- **Code Files**: 7 (2 HTML, 2 JS client, 1 JS server, 1 CSS, 1 JSON)
- **Documentation**: 13 files (instructions + prompts + READMEs)
- **Configuration**: 3 files (package.json, settings.json, .gitignore)
