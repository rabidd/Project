# Application Reference Guide

## Overview
This document provides a comprehensive reference of all application areas, components, and terminology used in the Budget Distribution Calculator. Use this guide to refer to specific parts of the application by their correct names.

---

## 1. Application Structure

### 1.1 Pages
- **Main List Page** (`index.html`) - The homepage showing all calculations
- **Calculation Page** (`calculation.html`) - The detailed view for editing a calculation
- **Modal Dialogs** - Popup windows for confirmations and messages

### 1.2 Navigation
- **Back Button** - Returns to the Main List Page
- **Language Selector** - Dropdown for switching between English/Russian
- **Version Selector** - Dropdown for viewing different iterations

---

## 2. Main List Page Components

### 2.1 Header Section
- **Page Title** - "Budget Distribution Calculator"
- **Language Selector Button** - Shows current language flag and code (🇬🇧 EN / 🇷🇺 RU)
- **Language Dropdown** - Opens on click to select language

### 2.2 Actions Section
- **Create New Calculation Button** - Primary action to start a new calculation

### 2.3 Calculations List
- **Calculation Cards** - Individual cards for each saved calculation
  - **Calculation Name** - The title of the calculation
  - **Total Budget** - Total budget amount
  - **Distributed** - Total distributed amount
  - **Items** - Number of employees/items
  - **Last Updated** - Timestamp of last modification
  - **Versions Section** - List of all iterations
    - **Current Version** - The active editable version
    - **Historical Versions** - Read-only past iterations with dates

---

## 3. Calculation Page - Header

### 3.1 Header Components
- **Back to List Button** - Returns to main page
- **Page Title** - Shows calculation name
- **Language Selector** - Same as main page
- **Version Selector** - Dropdown showing "Version X (Latest)" or historical versions
- **Save Indicator** - Shows "Saving...", "Saved", or "Error"

---

## 4. Calculation Page - Form Section

### 4.1 Basic Information
- **Calculation Name Field** - Text input for naming the calculation
- **Total Budget Field** - Currency input for total budget (read-only after first iteration)

### 4.2 Bandwidth Section (Available Budget for Raises)
This section appears after the first iteration is created.

**Components:**
- **Bandwidth Percentage Input** - Numeric input for percentage (0-100)
- **Bandwidth Summary Box** - Yellow box showing:
  - **Current Budget** - Sum of all current amounts
  - **Available for Raises** - Calculated budget available for increases
  - **Total Budget** - Final calculated total budget
- **Bandwidth History Chart** - Line graph showing bandwidth percentage across iterations

### 4.3 Billable Goal Section
This section appears after the first iteration is created.

**Components:**
- **Billable Goal Label** - "Billable Goal (%)"
- **Billable Goal Slider** - Range slider (0-100)
- **Billable Goal Input** - Numeric input synchronized with slider
- **Billable Goal History Chart** - Line graph showing goal percentage across iterations

---

## 5. Budget Distribution Section

### 5.1 Section Header
- **Budget Distribution Heading** - "Budget Distribution"
- **Add Item Button** - Creates a new employee/item entry

### 5.2 Item Card Structure
Each employee/item has a card with the following sections:

#### 5.2.1 Left Section - Personal Information
**Avatar Area:**
- **Avatar Circle** - Displays uploaded image or placeholder
- **Avatar Placeholder** - Shows first letter of name
- **Upload Avatar Button** (+) - Click to upload image
- **Remove Avatar Button** (×) - Click to remove image

**Name and Title Fields:**
- **Name Field** - Text input for employee name
- **Name Label** - "Name:"
- **Title Field** - Dropdown select for job title
- **Title Label** - "Title:"
- **Title Options** - A0-A5, B1-B5, C (English) or Junior/Middle/Senior Developer etc. (Russian)

**Personal Time Utilization:**
- **Utilization Label** - "Personal Time Utilization:"
- **Utilization Slider** - Range slider (0-100)
- **Utilization Number** - Percentage display
- **Utilization Indicator Badge** - Shows status:
  - "Meets" (green) - At or above goal
  - "Partially Meets" (yellow) - Within 10% below goal
  - "Not Meets" (red) - More than 10% below goal

**Performance Rating:**
- **Performance Label** - "Performance:"
- **Performance Number** - Numeric value (0.0-4.0)
- **Performance Indicator Badge** - Shows level:
  - "Below expectations" (red) - 0.0-0.4
  - "Partially meets" (orange) - 0.5-1.4
  - "Meets expectations" (green) - 1.5-2.4
  - "Exceeds" (blue) - 2.5-3.4
  - "Significantly exceeds" (purple) - 3.5-4.0
- **Performance Slider** - Range slider (0-4, step 0.1)
- **Performance Scale Labels** - Click to set exact values:
  - "Below" → 0.0
  - "Partially meets" → 1.0
  - "Meets expectations" → 2.0
  - "Exceeds" → 3.0
  - "Significantly exceeds" → 4.0

#### 5.2.2 Right Section - Financial Information

**Amount Fields (First Iteration):**
- Single **Amount Field** - Currency input

**Amount Fields (Subsequent Iterations):**
- **Current Amount** - Read-only field showing previous iteration amount
- **New Amount** - Editable currency input with slider
- **New Amount Slider** - Range slider for adjusting amount

**New Item Badge (for items added mid-iteration):**
- **"New in this iteration" Badge** - Orange badge
- **New Item Note** - Explanation text about inclusion timing

**Percentile Section:**
- **Current Salary Percentile** - Visual bar chart showing position among peers
  - Title shows job title in parentheses
  - **Percentile Values** - Min / P25 / P50 / P75 / Max
  - **Current Salary Marker** - Middle row showing employee's position
  - **Percentile Bar** - 4-segment colored bar:
    - 0-25% (Red)
    - 25-50% (Yellow)
    - 50-75% (Green)
    - 75-100% (Green)
  - **Active Segment** - Darker shade indicating current position

- **New Salary Percentile** - Same structure for new amount

**Percentage Indicators:**
- **"% from previous" Row:**
  - Label: "% from previous:"
  - **Change Percentage** - Shows increase/decrease with arrow
  - **Dollar Change** - Absolute dollar amount
  - Color coded: Green (±1%), Yellow (2-5%), Red (>5%)

- **"% of raises budget" Row:**
  - Label: "% of raises budget:"
  - **Budget Percentage** - Percentage of available raises budget
  - **Budget Amount** - "of $X.XX"
  - Color coded: Grey (0%), Green (1-25%), Yellow (25-50%), Red (>50%)

**Status Messages:**
- **Raise Status Message** - Shows validation:
  - ✓ "Raise is within bandwidth target" (green)
  - ✓ "No change from previous amount" (green)
  - ⚠️ "Raise is above bandwidth target" (yellow)
  - ⚠️ "Raise is too high" (red)
  - ⚠️ "Salary reduction detected" (red)

- **Budget Status Message** - Shows budget impact:
  - ✓ "Budget allocation looks good" (green)
  - ✓ "No budget impact" (green)
  - ⚠️ "Raise uses significant portion of budget" (yellow)
  - ⚠️ "Raise uses too much of available budget" (red)

#### 5.2.3 Trend Charts (appears after multiple iterations)
- **Performance Trend Chart:**
  - Title: "PERFORMANCE:"
  - Shows line graph of performance across versions
  - Current value highlighted
  - Scale: 0-4
  
- **Salary Trend Chart:**
  - Title: "SALARY:"
  - Shows line graph of salary across versions
  - Current value highlighted
  - Auto-scaled

#### 5.2.4 Attributes Section
- **Attributes Heading** - "Attributes"
- **Add Attribute Button** - "+ Add Attribute"
- **Attribute Items:**
  - **Attribute Name Input** - Text field for attribute name
  - **Attribute Value Input** - Text field for attribute value
  - **Remove Attribute Button** (×) - Deletes the attribute
- **No Attributes Message** - "No attributes yet" (when empty)

#### 5.2.5 Item Actions
- **Remove Item Button** - Red button to delete the entire item

---

## 6. Summary Section

### 6.1 Budget Summary
- **Total Budget Row:**
  - Label: "Total Budget:"
  - Value: Dollar amount
  
- **Distributed Row:**
  - Label: "Distributed:"
  - Value: Dollar amount
  
- **Remaining Row:**
  - Label: "Remaining:"
  - Value: Dollar amount (blue if positive, red if negative)

### 6.2 Raises Budget Summary (appears in iterations)
Shows one of two states:

**Available State:**
- Label: "Raises Budget Available:"
- Value: "$X.XX remaining (Y% available)" (green)

**Overspent State:**
- Label: "Raises Budget Overspent:"
- Value: "$X.XX over budget (Y% overspent)" (red)

### 6.3 Action Buttons
- **Autobalance All Button** - "⚖️ Autobalance All" (green button)
  - Appears after first iteration
  - Distributes raises based on performance and utilization

### 6.4 Iteration Comparison (appears in iterations)
- **Previous Version Total Row:**
  - Label: "Previous Version Total:"
  - Value: Dollar amount
  
- **Change Row:**
  - Label: "Change:"
  - Value: Arrow and dollar amount
  - Color: Green (increase), Red (decrease), Grey (unchanged)

---

## 7. Bottom Action Buttons

### 7.1 Edit Mode Buttons
- **Create New Iteration Button** - "🔄 Create New Iteration" (green)
  - Freezes current version and creates new editable iteration
  
- **Delete Calculation Button** - "Delete Calculation" (red)
  - Permanently removes the calculation

### 7.2 Read-Only Mode
When viewing a historical version:
- Shows **"Historical Version (Read-only)"** badge
- All input fields are disabled
- Action buttons are hidden

---

## 8. Terminology Reference

### 8.1 Financial Terms
- **Budget** - Total amount available for distribution
- **Bandwidth** - Percentage increase available for raises
- **Distributed** - Sum of all allocated amounts
- **Remaining** - Unallocated budget (Total - Distributed)
- **Raises Budget** - Available budget for salary increases
- **Current Amount** - Salary from previous iteration
- **New Amount** - Proposed salary for current iteration
- **Percentile** - Position within salary range for job title

### 8.2 Performance Terms
- **Performance Rating** - Numeric score (0-4) indicating employee performance
- **Performance Level** - Categorical label for performance rating
- **Utilization** - Percentage of billable time
- **Billable Goal** - Target utilization percentage

### 8.3 System Terms
- **Iteration** - A version/snapshot of the calculation
- **Version** - Synonym for iteration
- **Historical Version** - Read-only past iteration
- **Current Version** - Latest editable iteration
- **Auto-balance** - Automatic distribution algorithm based on performance and utilization
- **Auto-save** - Automatic saving with 500ms debounce

### 8.4 UI Component Terms
- **Card** - Container for an item/employee
- **Badge** - Small colored label showing status
- **Indicator** - Visual element showing state (badge, color, icon)
- **Slider** - Range input control
- **Dropdown** - Select menu
- **Modal** - Popup dialog window
- **Tooltip** - Hover information (if implemented)

---

## 9. Color Coding System

### 9.1 Performance Colors
- **Red** - Below expectations (0.0-0.4)
- **Orange** - Partially meets (0.5-1.4)
- **Green** - Meets expectations (1.5-2.4)
- **Blue** - Exceeds (2.5-3.4)
- **Purple** - Significantly exceeds (3.5-4.0)

### 9.2 Utilization Colors
- **Green** - Meets (≥ goal)
- **Yellow** - Partially Meets (goal-10 to goal-1)
- **Red** - Not Meets (< goal-10)

### 9.3 Percentage Change Colors
- **Green** - ±1%
- **Yellow** - 2-5%
- **Red** - >5%

### 9.4 Budget Percentage Colors
- **Grey** - 0%
- **Green** - 1-25%
- **Yellow** - 25-50%
- **Red** - >50%

### 9.5 Percentile Segment Colors
- **Red** - 0-25th percentile
- **Yellow** - 25-50th percentile
- **Green** - 50-75th percentile
- **Green (darker)** - 75-100th percentile

---

## 10. Data Flow & Relationships

### 10.1 Iteration Flow
1. **First Iteration** - Manual budget, single amount field
2. **Create Iteration** - Freezes current, becomes "Previous"
3. **New Iteration** - Calculated budget, dual amount fields (Current/New)
4. **Bandwidth Applied** - Available raises calculated from bandwidth %
5. **Auto-balance Available** - Can distribute based on performance

### 10.2 Amount Relationships
- **Total Budget (First)** = Manual input
- **Total Budget (After)** = Sum of Current Amounts + (Bandwidth % × Sum of Current)
- **Available for Raises** = Sum of Current Amounts × (Bandwidth % / 100)
- **Current Amount** = Previous iteration's New Amount (or Amount)
- **New Amount** = Proposed amount for this iteration

### 10.3 Percentile Calculation
- **Scope** - All employees with same job title
- **Calculation** - Position within sorted salary array
- **Segments** - 4 ranges: 0-25%, 25-50%, 50-75%, 75-100%
- **Boundaries** - P25, P50 (median), P75

---

## 11. File Reference

### 11.1 Main Application Files
- `public/index.html` - Main list page
- `public/calculation.html` - Calculation detail page
- `public/app.js` - Main list page logic
- `public/calculation.js` - Calculation page logic (2700+ lines)
- `public/styles.css` - All styles (2400+ lines)
- `public/modal.js` - Modal dialog system

### 11.2 Localization Files
- `public/i18n.js` - LocalizationManager class
- `public/locales/en.js` - English translations
- `public/locales/ru.js` - Russian translations with custom fields

### 11.3 Backend Files
- `server.js` - Express API server
- `data/calculations.json` - Data storage

### 11.4 Instruction Files
- `instructions/main.agent.md` - Main instruction catalog
- `instructions/application-reference.agent.md` - This file
- `instructions/manage-localization.agent.md` - Localization guide
- Other instruction files for specific features

---

## 12. Usage Examples

### 12.1 Referring to Components
**Correct:**
- "Update the Performance Indicator Badge to show green"
- "The Bandwidth Summary Box shows incorrect calculations"
- "Add a new field to the Left Section of the Item Card"
- "The Percentile Bar should have 4 segments"

**Incorrect:**
- "Update the performance thing"
- "The yellow box"
- "Left side of the box"
- "The bar chart thing"

### 12.2 Describing Locations
**Correct:**
- "In the Summary Section, below the Distributed Row"
- "On the Item Card, in the Right Section, above the Percentile charts"
- "In the Header, next to the Language Selector"

**Incorrect:**
- "At the bottom"
- "On the right"
- "Near the top"

### 12.3 Requesting Changes
**Correct:**
- "Change the Performance Scale Labels to use shorter text"
- "Move the Auto-balance Button to the Actions Section"
- "Update the Utilization Indicator Badge colors"

**Incorrect:**
- "Change the performance labels"
- "Move the balance button"
- "Update the colors"

---

## 13. Quick Reference Tables

### 13.1 Performance Scale
| Rating | Level | Color | Label |
|--------|-------|-------|-------|
| 0.0-0.4 | Below | Red | Below expectations |
| 0.5-1.4 | Partial | Orange | Partially meets |
| 1.5-2.4 | Meets | Green | Meets expectations |
| 2.5-3.4 | Exceeds | Blue | Exceeds |
| 3.5-4.0 | Significant | Purple | Significantly exceeds |

### 13.2 Section Hierarchy
```
Calculation Page
├── Header
│   ├── Back Button
│   ├── Page Title
│   ├── Language Selector
│   └── Version Selector
├── Form Section
│   ├── Calculation Name
│   ├── Total Budget
│   ├── Bandwidth Section
│   └── Billable Goal Section
├── Budget Distribution Section
│   ├── Section Header
│   └── Item Cards
│       ├── Left Section (Personal Info)
│       ├── Right Section (Financial Info)
│       ├── Trend Charts
│       ├── Attributes Section
│       └── Item Actions
├── Summary Section
│   ├── Budget Summary
│   ├── Raises Budget Summary
│   ├── Action Buttons
│   └── Iteration Comparison
└── Bottom Actions
    ├── Create Iteration Button
    └── Delete Calculation Button
```

---

## Notes for Developers & AI Agents

1. **Always use the proper component names** from this guide when discussing features
2. **Reference section hierarchy** when describing locations
3. **Use consistent terminology** across all documentation and code
4. **Update this guide** when adding new features or components
5. **Refer to this guide** before making changes to ensure consistency

---

*Last Updated: January 29, 2026*
*Version: 1.0*
