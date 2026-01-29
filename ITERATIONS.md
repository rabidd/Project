# Iteration Feature

## 🔄 Budget Iteration & Version History

Track budget changes over time with version control functionality. Perfect for annual salary reviews, quarterly budgets, or any recurring budget process.

## ✨ Key Concepts

### Version History
- Each iteration creates a **frozen snapshot** of the budget
- Previous versions are **read-only** - cannot be modified
- Current version is always **editable**
- View any historical version at any time

### Use Cases
- 📅 **Annual Salary Reviews** - Track year-over-year changes
- 📊 **Quarterly Budgets** - Compare Q1 vs Q2 vs Q3 vs Q4
- 🎯 **Budget Revisions** - Track budget adjustments
- 📈 **Growth Tracking** - See how allocations change over time
- 💰 **Forecasting** - Plan future budget based on history

## 🎯 How It Works

### Creating an Iteration

1. **Work on your current budget** - Add items, set amounts, attributes
2. **Click "🔄 Create New Iteration"** button
3. **Confirm the action** - Current version will be frozen
4. **New version created** - All values inherited as starting point

### What Gets Saved
- ✅ Budget name
- ✅ Total budget amount
- ✅ All items with amounts
- ✅ Item avatars
- ✅ All attributes
- ✅ Timestamp of iteration
- ✅ Version number

### What Happens After
- **Previous version** = Read-only, viewable anytime
- **New version** = Editable, inherits all data
- **You can modify** new values for the new iteration
- **Track changes** with previous value indicators

## 🎨 UI Features

### Version Badge
- **Blue badge** - Current/latest version (editable)
- **Yellow badge** - Historical version (read-only)
- Shows version number and date

### Version Selector
- **Dropdown menu** appears when you have iterations
- Select any version to view
- Shows date of each version

### Read-Only Mode
- All fields grayed out
- Buttons disabled
- "READ ONLY" indicator
- "View Latest Version" button to return

### Change Indicators
- **Previous value** shown below current amount
- **Green ↑** for increases
- **Red ↓** for decreases
- **Comparison section** in summary

## 📊 Version Comparison

### Item-Level Comparison
Each item shows:
```
Current Amount: $25,000
Previous: $20,000 ↑ $5,000
```

### Summary Comparison
```
Previous Version Total: $100,000
Change: ↑ $15,000
```

## 💾 Data Structure

```json
{
  "id": "1706400000000",
  "name": "2026 Budget",
  "totalBudget": 120000,
  "items": [...],
  "iterations": [
    {
      "name": "2025 Budget",
      "totalBudget": 100000,
      "items": [...],
      "iterationDate": "2025-01-15T10:00:00.000Z",
      "versionNumber": 1
    },
    {
      "name": "2026 Budget",
      "totalBudget": 110000,
      "items": [...],
      "iterationDate": "2026-01-15T10:00:00.000Z",
      "versionNumber": 2
    }
  ],
  "createdAt": "2025-01-15T10:00:00.000Z",
  "updatedAt": "2026-01-28T10:00:00.000Z"
}
```

## 🚀 Workflow Example

### Annual Salary Review Process

**Year 1 (2025):**
1. Create calculation "Annual Salaries"
2. Add team members with 2025 salaries
3. Click "Create New Iteration" at year end

**Year 2 (2026):**
1. Calculation opens with 2025 values as starting point
2. Adjust salaries for 2026
3. See previous values and increases
4. Save changes
5. Click "Create New Iteration" at year end

**Year 3 (2027):**
1. Use version selector to compare:
   - Version 1: 2025 salaries
   - Version 2: 2026 salaries
   - Current: 2027 salaries (editable)

## 🎯 Best Practices

### When to Iterate
- ✅ End of budget period (year, quarter, month)
- ✅ Before major budget revision
- ✅ When finalizing a budget version
- ✅ Before presenting to stakeholders

### Naming Conventions
- Include **time period** in name (2025, Q1 2026, etc.)
- Be **descriptive** for easy identification
- Update name when creating iteration if needed

### Before Iterating
- ✅ Review all amounts
- ✅ Save the current version
- ✅ Ensure all data is correct
- ✅ Consider exporting backup

## 📋 Version Management

### Viewing Versions
- Use **version selector** dropdown
- Shows all versions with dates
- Click to switch between versions

### Version States
- **Current (Latest)** - Editable, can iterate
- **Historical** - Read-only, can view only

### Navigation
- **View Latest Version** button - Return to current from history
- **Version selector** - Jump to any version
- **URL parameter** - `?version=0` for specific version

## 🎨 Visual Indicators

### Colors
- **Blue** - Current/editable version
- **Yellow** - Historical/read-only version
- **Green** - Value increases
- **Red** - Value decreases
- **Gray** - Unchanged values

### Icons
- 🔄 - Create iteration
- ↑ - Increase
- ↓ - Decrease
- 🔒 - Read-only indicator

## 🔐 Data Protection

### Immutability
- Historical versions **cannot be edited**
- Prevents accidental changes
- Preserves audit trail

### Deletion
- Deleting calculation deletes **all versions**
- Export before deleting for backup
- No way to recover after deletion

## 📈 Reporting Benefits

### Trend Analysis
- Track budget growth over time
- Identify spending patterns
- Compare period over period

### Audit Trail
- Complete history of all changes
- Timestamps for each version
- Accountability and transparency

### Forecasting
- Use historical data
- Plan future allocations
- Predict trends

## 🎓 Tips

1. **Create iterations regularly** - Don't wait too long
2. **Review before iterating** - Double-check accuracy
3. **Use consistent timing** - Annual, quarterly, etc.
4. **Document changes** - Use attributes for notes
5. **Export important versions** - External backup
6. **Name versions clearly** - Easy to identify later

## ⚠️ Important Notes

- ⚠️ Iterations cannot be undone
- ⚠️ Historical versions are permanent
- ⚠️ Current version can always be edited
- ⚠️ Version numbers auto-increment
- ⚠️ Iteration date is automatically set

---

Perfect for tracking budget evolution over time! 🔄📊
