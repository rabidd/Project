// English localization
const en = {
    code: 'en',
    name: 'English',
    
    // Navigation
    nav: {
        backToList: '← Back to List',
        version: 'Version',
        calculations: 'Salary Calculation',
        home: 'Budget Distribution Calculator'
    },
    
    // Buttons
    buttons: {
        addItem: '👤 New Hire',
        addAttribute: '+ Add Extramile',
        removeItem: '🔥 Fire Employee',
        autobalance: '⚖️ Autobalance All',
        createIteration: '🔄 Create New Iteration',
        createNew: 'Create New Calculation',
        deleteCalculation: 'Delete Calculation',
        saveCalculation: 'Save Calculation',
        cancel: 'Cancel',
        confirm: 'Confirm',
        close: 'Close',
        uploadAvatar: 'Upload Photo',
        removeAvatar: 'Remove'
    },
    
    // List page
    list: {
        title: 'Existing Calculations',
        noCalculations: 'No calculations yet. Create one to get started!',
        versions: 'Versions',
        current: 'Current',
        totalBudget: 'Total Budget',
        distributed: 'Distributed',
        items: 'Items',
        lastUpdated: 'Last updated'
    },
    
    // Fields
    fields: {
        calculationName: 'Calculation Name',
        totalBudget: 'Total Budget',
        totalBudgetDistributed: 'Total Budget Distributed',
        availableBandwidth: 'Available Budget for Raises (%)',
        billableGoal: 'Billable Goal',
        budgetDistribution: 'Budget Distribution',
        name: 'Name',
        title: 'Title',
        expectations: 'Expectations',
        amount: 'Amount',
        currentAmount: 'Current Amount',
        newAmount: 'New Amount',
        performance: 'Performance',
        personalUtilization: 'Personal Time Utilization',
        extramile: 'Extramile Success & Fails',
        excludeFromCalculations: 'Exclude from current iteration calculations',
        exclusionJustification: 'Justification for exclusion',
        fired: 'Fired',
        rehired: 'Rehired'
    },
    
    // Placeholders
    placeholders: {
        attributeName: 'Describe success or fail...',
        attributeValue: 'Impact (-5 to +5)'
    },
    
    // Messages
    messages: {
        noItems: 'No items yet. Click "Add Item" to start distributing your budget.',
        noAttributes: 'No attributes yet',
        newInIteration: 'New in this iteration',
        newItemNote: 'This item will be included in budget calculations starting from the next iteration.'
    },
    
    // Performance levels
    performance: {
        label: 'PERFORMANCE:',
        levels: {
            belowExpectations: 'Below expectations',
            partiallyMeets: 'Partially meets',
            meets: 'Meets expectations',
            exceeds: 'Exceeds',
            significantlyExceeds: 'Significantly exceeds'
        }
    },
    
    // Utilization levels
    utilization: {
        meets: 'Meets',
        partiallyMeets: 'Partially meets',
        notMeets: 'Not meets'
    },
    
    // Expectations levels
    expectations: {
        levels: {
            notMeet: 'Not Meet',
            partiallyMeet: 'Partially Meet',
            meet: 'Meet'
        }
    },
    
    // Percentile
    percentile: {
        currentTitle: 'Current Salary Percentile',
        newTitle: 'New Salary Percentile',
        fromPrevious: '% from previous',
        ofRaisesBudget: '% of raises budget',
        onlyOne: 'Only one',
        noData: 'No data',
        noTitle: 'No title selected'
    },
    
    // Indicators
    indicators: {
        salaryReduction: '⚠️ Salary reduction detected',
        raiseTooHigh: '⚠️ Raise is too high (>{{percent}}% of bandwidth)',
        raiseAboveTarget: '⚠️ Raise is above bandwidth target ({{min}}%-{{max}}%)',
        raiseWithinTarget: '✓ Raise is within bandwidth target',
        noChange: '✓ No change from previous amount',
        salaryReductionBudget: '⚠️ Salary reduction - negative impact on budget',
        raiseTooMuchBudget: '⚠️ Raise uses too much of available budget (>50%)',
        raiseSignificantBudget: '⚠️ Raise uses significant portion of budget (25-50%)',
        budgetLooksGood: '✓ Budget allocation looks good',
        noBudgetImpact: '✓ No budget impact',
        fromPrevious: '% from previous:',
        ofRaisesBudget: '% of raises budget:',
    },
    
    // Modals
    modals: {
        createIteration: {
            title: 'Create New Iteration',
            message: 'This will freeze the current version and create a new iteration. You can always view previous versions. Continue?',
            confirm: 'Create Iteration'
        },
        autobalance: {
            availableAfterIteration: 'Auto Balance is only available after the first iteration.',
            setBandwidth: 'Please set the "Available Budget for Raises (%)" first.',
            noItems: 'No items to balance.',
            success: 'Auto-balanced! Distributed ${{amount}} based on performance (avg {{percent}}% raise)'
        },
        success: 'Success',
        error: 'Error',
        warning: 'Warning',
        info: 'Notice'
    },
    
    // Titles options
    titleOptions: {
        selectTitle: 'Select Title',
        titles: ['A0', 'A1', 'A2', 'A3', 'A4', 'A5', 'B1', 'B2', 'B3', 'B4', 'B5', 'C']
    },
    
    // Version badge
    versionBadge: {
        current: 'Current Version',
        historical: 'Historical Version (Read-only)'
    },
    
    // Summary
    summary: {
        currentBudget: 'Current Budget',
        availableForRaises: 'Available for Raises',
        totalBudget: 'Total Budget',
        distributed: 'Distributed',
        remaining: 'Remaining',
        previousVersionTotal: 'Previous Version Total',
        change: 'Change',
        raisesBudgetAvailable: 'Raises Budget Available',
        raisesBudgetOverspent: 'Raises Budget Overspent',
        overBudget: 'over budget',
        overspent: 'overspent',
        budgetOverspent: 'Budget Overspent',
        available: 'available'
    },
    
    // Charts
    charts: {
        performance: 'PERFORMANCE:',
        salary: 'SALARY:',
        billableGoalHistory: 'Billable Goal History'
    },
    
    // New Hire Modal
    newHire: {
        title: 'Add New Hire',
        nameLabel: 'Employee Name',
        namePlaceholder: 'Enter full name',
        titleLabel: 'Title',
        titlePlaceholder: 'Select title',
        amountLabel: 'Current Amount',
        amountPlaceholder: '0.00',
        submitButton: '✓ Add Employee',
        cancelButton: 'Cancel',
        validationName: 'Please enter employee name',
        validationTitle: 'Please select a title',
        validationAmount: 'Please enter a valid amount',
        hireType: 'Hire Type',
        newHire: 'New Hire',
        rehire: 'Rehire Ex-Employee',
        selectExEmployee: 'Select Ex-Employee',
        selectExEmployeePlaceholder: 'Choose an ex-employee...',
        validationExEmployee: 'Please select an ex-employee to rehire'
    }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = en;
}
