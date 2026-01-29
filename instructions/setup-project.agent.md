- Project requires Node.js installed on local machine.
- Download Node.js from https://nodejs.org if not installed.
- Install dependencies using `npm install` in project root directory.
- Dependencies include: `express` (web server) and `cors` (cross-origin support).
- Start server using `npm start` command.
- Server runs on `http://localhost:3000` by default.
- Backend serves static files from `public/` folder.
- Backend manages data in `data/calculations.json` file.
- File structure:
  + `public/` - Frontend files (HTML, CSS, JavaScript).
  + `data/` - Data storage (calculations.json).
  + `server.js` - Backend API server.
  + `package.json` - Node.js project configuration.
  + `instructions/` - Project documentation and instructions.
  + `.github/` - GitHub Copilot integration.
- API endpoints available at `/api/calculations` base path.
- Server automatically creates `data/calculations.json` if missing.
- Stop server using `Ctrl+C` in terminal.
- Data persists in JSON file between server restarts.
- No database installation required - uses file-based storage.
- Frontend communicates with backend via REST API calls.
- All data operations (CRUD) handled by server, not browser.
