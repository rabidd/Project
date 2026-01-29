- Click "📥 Export to File" button on main page to download all calculations.
- Export creates JSON file named `budget-calculations-YYYY-MM-DD.json`.
- Exported file contains complete array of all calculations with items and attributes.
- File can be used as backup, version control, or data transfer.
- Click "📤 Import from File" button to upload previously exported JSON file.
- Import shows confirmation dialog with count comparison before replacing data.
- Import validates JSON format before attempting to load data.
- Invalid file format shows error message with guidance.
- Export/import useful for:
  + Backing up data outside browser/server.
  + Transferring data between computers.
  + Sharing calculations with team members.
  + Version control of budget data.
  + Migrating between environments.
- Exported JSON matches exact structure in `data/calculations.json`.
- Can manually edit exported file and re-import if needed.
- Import replaces all existing data - use with caution.
