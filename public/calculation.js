// Data Storage Manager with API calls
class DataManager {
    constructor() {
        this.apiUrl = 'http://localhost:3000/api/calculations';
    }

    async getCalculation(id) {
        try {
            const response = await fetch(`${this.apiUrl}/${id}`);
            if (response.ok) {
                return await response.json();
            }
            return null;
        } catch (error) {
            console.error('Error fetching calculation:', error);
            return null;
        }
    }

    async updateCalculation(id, data) {
        try {
            const response = await fetch(`${this.apiUrl}/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            return await response.json();
        } catch (error) {
            console.error('Error updating calculation:', error);
            return null;
        }
    }

    async deleteCalculation(id) {
        try {
            await fetch(`${this.apiUrl}/${id}`, {
                method: 'DELETE'
            });
        } catch (error) {
            console.error('Error deleting calculation:', error);
        }
    }
}

// Initialize
const dataManager = new DataManager();
let currentCalculation = null;
let isReadOnly = false;

// Generate unique ID for employees
function generateEmployeeId() {
    return 'EMP-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
}

// Initialize i18n system
if (typeof i18n !== 'undefined' && typeof en !== 'undefined' && typeof ru !== 'undefined') {
    i18n.registerLocale(en);
    i18n.registerLocale(ru);
    i18n.init();
    console.log('i18n initialized with locale:', i18n.getLocale());
    
    // Update the language button immediately with the saved locale
    setTimeout(() => {
        const langFlag = document.getElementById('currentLangFlag');
        const langCode = document.getElementById('currentLangCode');
        if (langFlag && langCode) {
            const currentLang = i18n.getLocale();
            langFlag.textContent = currentLang === 'en' ? '🇬🇧' : '🇷🇺';
            langCode.textContent = currentLang.toUpperCase();
        }
    }, 0);
}

// Language selector functionality
function initLanguageSelector() {
    const langBtn = document.getElementById('langBtn');
    const langDropdown = document.getElementById('langDropdown');
    const langOptions = document.querySelectorAll('.lang-option');
    
    console.log('Initializing language selector...', {
        langBtn: !!langBtn,
        langDropdown: !!langDropdown,
        langOptionsCount: langOptions.length
    });
    
    if (!langBtn || !langDropdown) {
        console.error('Language selector elements not found!');
        return;
    }
    
    // Toggle dropdown
    langBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        console.log('Language button clicked!');
        langDropdown.classList.toggle('show');
        console.log('Dropdown has "show" class:', langDropdown.classList.contains('show'));
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', () => {
        langDropdown.classList.remove('show');
    });
    
    // Handle language selection
    langOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            e.stopPropagation();
            const lang = option.dataset.lang;
            console.log('Language option clicked:', lang);
            console.log('Current locale before:', i18n.getLocale());
            
            if (i18n.getLocale() !== lang) {
                const success = i18n.setLocale(lang);
                console.log('setLocale returned:', success);
                console.log('Current locale after:', i18n.getLocale());
                console.log('Calling updateLanguageUI...');
                updateLanguageUI();
                langDropdown.classList.remove('show');
            }
        });
    });
    
    // Update active state on language change
    i18n.onChange(() => {
        updateLanguageUI();
    });
    
    // Initial button state update (without full UI render)
    updateLanguageButton();
}

function updateLanguageButton() {
    const currentLang = i18n.getLocale();
    const langFlag = document.getElementById('currentLangFlag');
    const langCode = document.getElementById('currentLangCode');
    const langOptions = document.querySelectorAll('.lang-option');
    
    // Update button flag and code
    if (langFlag && langCode) {
        langFlag.textContent = currentLang === 'en' ? '🇬🇧' : '🇷🇺';
        langCode.textContent = currentLang.toUpperCase();
    }
    
    // Update active state in dropdown
    langOptions.forEach(option => {
        if (option.dataset.lang === currentLang) {
            option.classList.add('active');
        } else {
            option.classList.remove('active');
        }
    });
}

function updateLanguageUI() {
    console.log('updateLanguageUI called, locale:', i18n.getLocale());
    const currentLang = i18n.getLocale();
    const langFlag = document.getElementById('currentLangFlag');
    const langCode = document.getElementById('currentLangCode');
    const langOptions = document.querySelectorAll('.lang-option');
    
    // Update button flag and code
    if (langFlag && langCode) {
        const newFlag = currentLang === 'en' ? '🇬🇧' : '🇷🇺';
        const newCode = currentLang.toUpperCase();
        console.log('Updating button to:', newFlag, newCode);
        langFlag.textContent = newFlag;
        langCode.textContent = newCode;
    }
    
    // Update active state in dropdown
    langOptions.forEach(option => {
        if (option.dataset.lang === currentLang) {
            option.classList.add('active');
        } else {
            option.classList.remove('active');
        }
    });
    
    console.log('Calling renderUI...');
    // Re-render the entire UI with new translations
    renderUI();
}

function renderUI() {
    console.log('renderUI called, currentCalculation:', !!currentCalculation);
    // Only proceed if data is loaded
    if (!currentCalculation) {
        console.log('Skipping UI render - calculation not loaded yet');
        return;
    }
    
    console.log('Updating page with locale:', i18n.getLocale());
    
    // Update page title
    document.title = t('nav.calculations');
    console.log('Page title set to:', document.title);
    
    // Update header
    const headerTitle = document.querySelector('header h1');
    if (headerTitle && currentCalculation) {
        headerTitle.textContent = currentCalculation.name;
        console.log('Header title set to:', currentCalculation.name);
    }
    
    // Update all static text elements
    updateStaticLabels();
    
    // Re-render items list
    renderItems();
    console.log('Items re-rendered');
}

function updateStaticLabels() {
    console.log('Updating static labels to locale:', i18n.getLocale());
    
    // Back button
    const backBtn = document.getElementById('backBtn');
    if (backBtn) backBtn.textContent = t('nav.backToList');
    
    // Add Item button
    const addItemBtn = document.getElementById('addItemBtn');
    if (addItemBtn) addItemBtn.textContent = t('buttons.addItem');
    
    // Auto-balance button
    const autoBalanceBtn = document.getElementById('autoBalanceBtn');
    if (autoBalanceBtn) autoBalanceBtn.textContent = t('buttons.autobalance');
    
    // Create Iteration button
    const createIterationBtn = document.getElementById('createIterationBtn');
    if (createIterationBtn) createIterationBtn.textContent = t('buttons.createIteration');
    
    // Delete button
    const deleteBtn = document.getElementById('deleteBtn');
    if (deleteBtn) deleteBtn.textContent = t('buttons.deleteCalculation');
    
    // Form labels
    const labels = {
        'calculationName': 'fields.calculationName',
        'totalBudget': 'fields.totalBudget',
        'bandwidthPercent': 'fields.availableBandwidth',
        'billableGoal': 'fields.billableGoal'
    };
    
    Object.keys(labels).forEach(id => {
        const label = document.querySelector(`label[for="${id}"]`);
        if (label) {
            label.textContent = t(labels[id]) + ':';
        }
    });
    
    // Budget Distribution heading
    const budgetHeading = document.querySelector('.budget-items h2');
    if (budgetHeading) budgetHeading.textContent = t('fields.budgetDistribution') || 'Budget Distribution';
    
    // Bandwidth summary labels
    const currentBudgetLabel = document.querySelector('.bandwidth-info-row:nth-child(1) span:first-child');
    if (currentBudgetLabel) currentBudgetLabel.textContent = t('summary.currentBudget') + ':';
    
    const availableLabel = document.querySelector('.bandwidth-info-row.highlight span:first-child');
    if (availableLabel) availableLabel.textContent = t('summary.availableForRaises') + ':';
    
    const totalLabel = document.querySelector('.bandwidth-info-row.total span:first-child');
    if (totalLabel) totalLabel.textContent = t('summary.totalBudget') + ':';
    
    // Summary section labels
    const summaryLabels = document.querySelectorAll('.summary .summary-row span:first-child');
    if (summaryLabels.length >= 3) {
        summaryLabels[0].textContent = t('summary.totalBudget') + ':';
        summaryLabels[1].textContent = t('summary.distributed') + ':';
        summaryLabels[2].textContent = t('summary.remaining') + ':';
    }
    
    console.log('Static labels updated');
}

// Helper function to get color based on budget distribution percentage
// 0% = purple (unused), 50% = green, 100% = green (perfect), >100% = yellow then red (overspent)
function getBudgetDistributionColor(percentDistributed) {
    if (percentDistributed <= 0) return '#9333ea'; // Purple for 0% (unused)
    
    if (percentDistributed > 100) {
        // Overspent - yellow to red gradient
        if (percentDistributed <= 110) {
            // 100-110%: Green to Yellow (slightly overspent)
            const ratio = (percentDistributed - 100) / 10;
            return `rgb(${Math.round(5 + (220 - 5) * ratio)}, ${Math.round(150 + (202 - 150) * ratio)}, ${Math.round(105 - (105 - 38) * ratio)})`;
        } else if (percentDistributed <= 125) {
            // 110-125%: Yellow (moderate overspent)
            return '#dcca26'; // Yellow
        } else {
            // 125%+: Red (heavily overspent)
            return '#dc2626';
        }
    }
    
    if (percentDistributed < 50) {
        // 0-50%: Purple → Yellow → Green
        if (percentDistributed < 25) {
            // Purple to Yellow (0-25%)
            const ratio = percentDistributed / 25;
            return `rgb(${Math.round(147 + (220 - 147) * ratio)}, ${Math.round(51 + (202 - 51) * ratio)}, ${Math.round(234 - (234 - 38) * ratio)})`;
        } else {
            // Yellow to Green (25-50%)
            const ratio = (percentDistributed - 25) / 25;
            return `rgb(${Math.round(220 - (220 - 5) * ratio)}, ${Math.round(202 - (202 - 150) * ratio)}, ${Math.round(38 + (105 - 38) * ratio)})`;
        }
    } else {
        // 50-100%: Green (optimal range)
        return '#059669'; // Stay green from 50% to 100%
    }
}

// Helper function to get translated title options
function getTitleOptions() {
    const localeData = i18n.getLocaleData();
    if (localeData && localeData.titleOptions && localeData.titleOptions.titles) {
        return localeData.titleOptions.titles;
    }
    return ['A0', 'A1', 'A2', 'A3', 'A4', 'A5', 'B1', 'B2', 'B3', 'B4', 'B5', 'C'];
}

// Helper function to get performance level label
function getTranslatedPerformanceLabel(level) {
    const labels = {
        0: t('performance.levels.belowExpectations'),
        1: t('performance.levels.partiallyMeets'),
        2: t('performance.levels.meets'),
        3: t('performance.levels.exceeds'),
        4: t('performance.levels.significantlyExceeds')
    };
    return labels[level] || labels[2];
}

// Helper function to get utilization level label
function getTranslatedUtilizationLabel(util, goal) {
    if (util >= goal) return t('utilization.levels.meets');
    if (util >= goal - 10) return t('utilization.levels.partiallyMeets');
    return t('utilization.levels.notMeets');
}

// Helper function to get expectations level label
function getTranslatedExpectationsLabel(level) {
    const labels = {
        0: t('expectations.levels.notMeet'),
        1: t('expectations.levels.partiallyMeet'),
        2: t('expectations.levels.meet')
    };
    return labels[level] || labels[2];
}

// Helper function to get expectations class
function getExpectationsClass(level) {
    if (level === 0) return 'red';
    if (level === 1) return 'yellow';
    return 'green';
}

// Currency formatting utilities
function formatCurrency(value) {
    const num = parseFloat(value) || 0;
    return num.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function parseCurrency(value) {
    // Remove commas and parse as float
    return parseFloat(String(value).replace(/,/g, '')) || 0;
}

function formatCurrencyInput(event) {
    const input = event.target;
    let cursorPosition = input.selectionStart;
    const oldValue = input.value;
    
    // Count digits before cursor in old value
    const beforeCursor = oldValue.substring(0, cursorPosition);
    const digitsBeforeCursor = (beforeCursor.match(/\d/g) || []).length;
    
    // Parse and format
    const numValue = parseCurrency(input.value);
    const formatted = formatCurrency(numValue);
    
    // Update value
    input.value = formatted;
    
    // Calculate new cursor position by counting digits
    let newPosition = 0;
    let digitsFound = 0;
    
    for (let i = 0; i < formatted.length; i++) {
        if (/\d/.test(formatted[i])) {
            digitsFound++;
            if (digitsFound === digitsBeforeCursor) {
                newPosition = i + 1;
                break;
            }
        }
    }
    
    // If we haven't found enough digits, place cursor at the end
    if (newPosition === 0 || digitsFound < digitsBeforeCursor) {
        newPosition = formatted.length;
    }
    
    // Set cursor position
    input.setSelectionRange(newPosition, newPosition);
}
let currentVersionIndex = null;
const urlParams = new URLSearchParams(window.location.search);
const calculationId = urlParams.get('id');
const versionParam = urlParams.get('version');

// Auto-save functionality
let autoSaveTimeout = null;
let isSaving = false;

async function autoSave() {
    if (isReadOnly || isSaving) return;
    
    isSaving = true;
    try {
        console.log('Auto-saving calculation:', calculationId);
        console.log('Current items newAmount values:', currentCalculation.items.map(i => ({
            name: i.name,
            amount: i.amount,
            newAmount: i.newAmount,
            previousAmount: i.previousAmount
        })));
        await dataManager.updateCalculation(calculationId, currentCalculation);
        showSaveIndicator('saved');
        console.log('Auto-save completed successfully');
    } catch (error) {
        console.error('Auto-save failed:', error);
        showSaveIndicator('error');
    } finally {
        isSaving = false;
    }
}

function triggerAutoSave() {
    if (isReadOnly) return;
    
    // Clear existing timeout
    if (autoSaveTimeout) {
        clearTimeout(autoSaveTimeout);
    }
    
    // Show saving indicator
    showSaveIndicator('saving');
    
    // Set new timeout (500ms debounce)
    autoSaveTimeout = setTimeout(() => {
        autoSave();
    }, 500);
}

function showSaveIndicator(status) {
    const indicator = document.getElementById('saveIndicator');
    if (!indicator) return;
    
    indicator.style.display = 'inline-block';
    
    if (status === 'saving') {
        indicator.textContent = '💾 Saving...';
        indicator.style.color = '#f59e0b';
        indicator.style.animation = 'pulse 1.5s ease-in-out infinite';
    } else if (status === 'saved') {
        indicator.textContent = '✓ Saved';
        indicator.style.color = '#10b981';
        indicator.style.animation = 'none';
        setTimeout(() => {
            indicator.style.display = 'none';
        }, 2000);
    } else if (status === 'error') {
        indicator.textContent = '⚠ Save failed';
        indicator.style.color = '#ef4444';
        indicator.style.animation = 'none';
    }
}

// Load calculation
async function loadCalculation() {
    currentCalculation = await dataManager.getCalculation(calculationId);
    
    if (!currentCalculation) {
        await Modal.error('Calculation not found! Redirecting to main page...', 'Not Found');
        window.location.href = 'index.html';
        return;
    }

    // Initialize iterations if not exists
    if (!currentCalculation.iterations) {
        currentCalculation.iterations = [];
    }
    
    // Ensure all items have IDs (backward compatibility)
    let needsSave = false;
    if (currentCalculation.items) {
        currentCalculation.items.forEach(item => {
            if (!item.id) {
                item.id = generateEmployeeId();
                needsSave = true;
            }
        });
        
        // Also ensure IDs in iterations
        if (currentCalculation.iterations) {
            currentCalculation.iterations.forEach(iteration => {
                if (iteration.items) {
                    iteration.items.forEach(item => {
                        if (!item.id) {
                            item.id = generateEmployeeId();
                            needsSave = true;
                        }
                    });
                }
            });
        }
        
        // Save if we added IDs
        if (needsSave) {
            await dataManager.updateCalculation(calculationId, currentCalculation);
        }
    }

    // Determine which version to show
    if (versionParam !== null) {
        currentVersionIndex = parseInt(versionParam);
        isReadOnly = true;
    } else {
        currentVersionIndex = currentCalculation.iterations.length;
        isReadOnly = false;
    }

    // If this is a new iteration (has previous versions) and current is editable
    // Set up previous amounts from last iteration
    if (!isReadOnly && currentCalculation.iterations.length > 0) {
        const prevIteration = currentCalculation.iterations[currentCalculation.iterations.length - 1];
        currentCalculation.items.forEach((item, index) => {
            const prevItem = prevIteration.items.find(pi => pi.name === item.name);
            if (prevItem) {
                item.previousAmount = prevItem.amount;
                // If newAmount doesn't exist, initialize it with previous amount
                if (item.newAmount === undefined) {
                    item.newAmount = item.amount;
                }
            }
        });
    }

    // Load version selector
    loadVersionSelector();

    // Get the data to display
    const displayData = getVersionData(currentVersionIndex);

    // Populate form
    document.getElementById('calculationName').value = displayData.name;
    document.getElementById('totalBudget').value = formatCurrency(displayData.totalBudget || 0);
    
    // Load bandwidth if exists
    if (currentCalculation.bandwidthPercent !== undefined) {
        document.getElementById('bandwidthPercent').value = currentCalculation.bandwidthPercent;
        document.getElementById('bandwidthSlider').value = currentCalculation.bandwidthPercent;
    }

    // Load billable goal if exists
    if (currentCalculation.billableGoal !== undefined) {
        document.getElementById('billableGoal').value = currentCalculation.billableGoal;
        document.getElementById('billableGoalSlider').value = currentCalculation.billableGoal;
    }

    // Set read-only mode
    setReadOnlyMode(isReadOnly);

    // Update version label
    updateVersionLabel();

    // Load items
    renderItems();
    updateSummary();
    
    // Apply saved language to UI
    updateStaticLabels();
}

// Get data for specific version
function getVersionData(versionIndex) {
    if (!currentCalculation || !currentCalculation.iterations) {
        return currentCalculation || {};
    }
    
    if (versionIndex === currentCalculation.iterations.length) {
        // Current/latest version
        return currentCalculation;
    } else {
        // Historical version
        return currentCalculation.iterations[versionIndex];
    }
}

// Load version selector dropdown
function loadVersionSelector() {
    const selector = document.getElementById('versionSelector');
    
    if (!currentCalculation || !currentCalculation.iterations || currentCalculation.iterations.length === 0) {
        selector.style.display = 'none';
        return;
    }

    selector.style.display = 'block';
    selector.innerHTML = '';

    // Add historical versions
    currentCalculation.iterations.forEach((iteration, index) => {
        const option = document.createElement('option');
        option.value = index;
        option.textContent = `Version ${index + 1} - ${new Date(iteration.iterationDate).toLocaleDateString()}`;
        selector.appendChild(option);
    });

    // Add current version
    const currentOption = document.createElement('option');
    currentOption.value = currentCalculation.iterations.length;
    currentOption.textContent = `Current Version - ${new Date(currentCalculation.updatedAt).toLocaleDateString()}`;
    selector.appendChild(currentOption);

    selector.value = currentVersionIndex;
}

// Update version label
function updateVersionLabel() {
    const label = document.getElementById('versionLabel');
    const badge = label.parentElement;

    if (isReadOnly) {
        badge.classList.add('readonly');
        label.innerHTML = `Version ${currentVersionIndex + 1} <span class="readonly-indicator">READ ONLY</span>`;
    } else if (currentCalculation.iterations.length > 0) {
        label.textContent = `Version ${currentVersionIndex + 1} (Latest)`;
    } else {
        label.textContent = 'Current Version';
    }
}

// Set read-only mode
function setReadOnlyMode(readonly) {
    const inputs = document.querySelectorAll('input, button.add-attribute-btn, button#addItemBtn');
    const editActions = document.getElementById('editActions');
    const readonlyActions = document.getElementById('readonlyActions');
    const bandwidthGroup = document.getElementById('bandwidthGroup');
    const hasIterations = currentCalculation.iterations && currentCalculation.iterations.length > 0;

    if (readonly) {
        document.getElementById('calculationName').setAttribute('readonly', true);
        document.getElementById('totalBudget').setAttribute('readonly', true);
        document.getElementById('addItemBtn').disabled = true;
        editActions.style.display = 'none';
        readonlyActions.style.display = 'flex';
        bandwidthGroup.style.display = 'none';
        document.getElementById('billableGoalGroup').style.display = 'none';
        document.getElementById('autoBalanceBtn').style.display = 'none';
    } else {
        document.getElementById('calculationName').removeAttribute('readonly');
        
        // Show/hide bandwidth section and total budget editability based on iterations
        if (hasIterations) {
            // From 2nd iteration onwards: show bandwidth, make total budget read-only
            bandwidthGroup.style.display = 'block';
            document.getElementById('billableGoalGroup').style.display = 'block';
            document.getElementById('totalBudget').setAttribute('readonly', true);
            document.getElementById('totalBudget').style.background = '#f3f4f6';
            document.getElementById('totalBudget').style.cursor = 'not-allowed';
            
            // Show auto balance button
            document.getElementById('autoBalanceBtn').style.display = 'flex';
            
            // Initialize bandwidth display
            calculateTotalBudgetFromBandwidth();
            
            // Show bandwidth history chart
            updateBandwidthHistoryChart();
            
            // Show billable goal history chart
            updateBillableGoalHistoryChart();
        } else {
            // First iteration: hide bandwidth, allow manual total budget entry
            bandwidthGroup.style.display = 'none';
            document.getElementById('billableGoalGroup').style.display = 'none';
            document.getElementById('totalBudget').removeAttribute('readonly');
            document.getElementById('totalBudget').style.background = '';
            document.getElementById('totalBudget').style.cursor = '';
            document.getElementById('autoBalanceBtn').style.display = 'none';
        }
        
        document.getElementById('addItemBtn').disabled = false;
        editActions.style.display = 'flex';
        readonlyActions.style.display = 'none';
    }
}

// Render budget items
function renderItems() {
    const itemsList = document.getElementById('itemsList');
    const displayData = getVersionData(currentVersionIndex);
    
    if (!displayData || !displayData.items || displayData.items.length === 0) {
        itemsList.innerHTML = `<div class="empty-state">${t('messages.noItems')}</div>`;
        return;
    }

    // Filter out fired employees based on iteration context
    const currentIterationNumber = currentCalculation.iterations ? currentCalculation.iterations.length : 0;
    const itemsToDisplay = displayData.items.filter(item => {
        // If not fired, always show
        if (!item.fired) return true;
        
        // If viewing a past iteration (isReadOnly), check if employee was fired before or during this iteration
        if (isReadOnly) {
            const viewingIterationNumber = currentVersionIndex;
            return item.firedInIteration === undefined || viewingIterationNumber <= item.firedInIteration;
        }
        
        // If viewing current (not read-only), show fired employees that were fired in this iteration
        // They should appear as read-only in the iteration where they were fired
        if (item.firedInIteration !== undefined && item.firedInIteration === currentIterationNumber) {
            return true;
        }
        
        // Don't show employees fired in previous iterations
        return false;
    });
    
    if (itemsToDisplay.length === 0) {
        itemsList.innerHTML = `<div class="empty-state">${t('messages.noItems')}</div>`;
        return;
    }

    itemsList.innerHTML = itemsToDisplay.map((item, displayIndex) => {
        // Find the original index in currentCalculation.items
        const index = displayData.items.findIndex(it => it === item);
        
        // Ensure backward compatibility with old iterations that don't have new fields
        if (!item.attributes) {
            item.attributes = [];
        }
        if (item.expectations === undefined) {
            item.expectations = 0; // Default to "Not Meet"
        }
        if (item.utilization === undefined) {
            item.utilization = 0;
        }
        if (item.performance === undefined) {
            item.performance = 2.0;
        }
        if (item.hiredInIteration === undefined) {
            item.hiredInIteration = 0; // Existing employees were here from the start
        }
        
        // Check if this employee is fired (for styling)
        const isFired = item.fired === true;
        
        // Get first letter for placeholder
        const firstLetter = item.name ? item.name.charAt(0).toUpperCase() : '?';
        
        // Generate avatar HTML
        const avatarHtml = item.avatar 
            ? `<img src="${item.avatar}" alt="Avatar" ${isFired ? 'style="opacity: 0.5; filter: grayscale(100%);"' : ''}>`
            : `<span class="avatar-placeholder" ${isFired ? 'style="opacity: 0.5;"' : ''}>${firstLetter}</span>`;
        
        // Determine if we should show dual amounts
        // Show dual amounts if there are iterations AND the item has previousAmount data
        const currentIterationExists = currentCalculation && currentCalculation.iterations && currentCalculation.iterations.length > 0;
        const isNewItem = !isReadOnly && currentIterationExists && (!item.previousAmount || item.previousAmount === 0);
        const showDualAmounts = currentIterationExists && item.previousAmount !== undefined && item.previousAmount > 0;
        
        // Calculate percentage change
        let percentageChangeHtml = '';
        if (showDualAmounts) {
            const prevAmount = item.previousAmount || 0;
            const newAmount = item.newAmount !== undefined ? item.newAmount : item.amount;
            const diff = newAmount - prevAmount;
            const percentChange = prevAmount !== 0 ? ((diff / prevAmount) * 100) : 0;
            
            // Calculate % of available raises budget (not total budget)
            let percentOfRaisesBudget = 0;
            let availableForRaises = 0;
            
            if (currentIterationExists) {
                // Calculate total current budget and available for raises
                const totalCurrentBudget = currentCalculation.items.reduce((sum, it) => 
                    sum + (it.previousAmount || 0), 0);
                const bandwidthPercent = currentCalculation.bandwidthPercent || 0;
                availableForRaises = totalCurrentBudget * (bandwidthPercent / 100);
                
                // Calculate what % of raises budget this person's raise is
                // Don't calculate for excluded employees - they don't affect the budget
                if (!item.excludeFromCalculations && availableForRaises > 0 && diff > 0) {
                    percentOfRaisesBudget = (diff / availableForRaises) * 100;
                }
            }
            
            let changeClass = 'neutral';
            let changeSymbol = '';
            if (percentChange > 0) {
                changeClass = 'increase';
                changeSymbol = '↑';
            } else if (percentChange < 0) {
                changeClass = 'decrease';
                changeSymbol = '↓';
            }
            
            // Color coding for % from previous
            // -2 and less: yellow, -1 to +1: green, +3-5: yellow, 5+: red
            let previousPercentClass = 'green';
            const absPercentChange = Math.abs(percentChange);
            if (percentChange <= -2) {
                previousPercentClass = 'yellow';
            } else if (percentChange >= -1 && percentChange <= 1) {
                previousPercentClass = 'green';
            } else if (absPercentChange >= 3 && absPercentChange <= 5) {
                previousPercentClass = 'yellow';
            } else if (absPercentChange > 5) {
                previousPercentClass = 'red';
            }
            
            // Color coding for % of raises budget
            // 0: grey, 1-25: green, 25-50: yellow, 50+: red
            let raisesBudgetClass = 'grey';
            if (percentOfRaisesBudget === 0) {
                raisesBudgetClass = 'grey';
            } else if (percentOfRaisesBudget > 0 && percentOfRaisesBudget <= 25) {
                raisesBudgetClass = 'green';
            } else if (percentOfRaisesBudget > 25 && percentOfRaisesBudget <= 50) {
                raisesBudgetClass = 'yellow';
            } else if (percentOfRaisesBudget > 50) {
                raisesBudgetClass = 'red';
            }
            
            // Generate visual percentile bars
            const currentPercentileBar = generatePercentileBar(item, true);
            const newPercentileBar = generatePercentileBar(item, false);
            
            percentageChangeHtml = `
                <div class="amount-change-indicator">
                    <div class="percentile-section">
                        <div class="percentile-title">${t('percentile.currentTitle')} (${item.title || 'N/A'})</div>
                        ${currentPercentileBar}
                    </div>
                    <div class="percentile-section">
                        <div class="percentile-title">${t('percentile.newTitle')} (${item.title || 'N/A'})</div>
                        ${newPercentileBar}
                    </div>
                    <div class="percentage-row">
                        <span class="percentage-label">${t('percentile.fromPrevious')}:</span>
                        <span class="change-percentage ${changeClass} color-${previousPercentClass}">
                            ${changeSymbol} ${Math.abs(percentChange).toFixed(1)}%
                        </span>
                        <span class="change-amount">
                            ${diff >= 0 ? '+' : ''}$${diff.toFixed(2)}
                        </span>
                    </div>
                    <div class="percentage-row">
                        <span class="percentage-label">${t('percentile.ofRaisesBudget')}:</span>
                        <span class="budget-percentage ${diff > 0 ? 'has-raise' : ''} color-${raisesBudgetClass}">
                            ${percentOfRaisesBudget.toFixed(2)}%
                        </span>
                        <span class="budget-amount">
                            of $${availableForRaises.toFixed(2)}
                        </span>
                    </div>
                </div>
            `;
        }
        
        // Generate historical trend graphs
        let performanceTrendHtml = '';
        let salaryTrendHtml = '';
        let extramileTrendHtml = '';
        
        if (currentIterationExists) {
            const performanceHistory = getPerformanceHistory(item.id);
            const salaryHistory = getItemHistory(item.id);
            const extramileHistory = getExtramileHistory(item.id);
            
            if (performanceHistory.length > 1) {
                performanceTrendHtml = generatePerformanceTrendGraph(performanceHistory, item.performance);
            }
            
            if (salaryHistory.length > 1) {
                salaryTrendHtml = generateTrendGraph(salaryHistory, item.newAmount !== undefined ? item.newAmount : item.amount);
            }
            
            if (extramileHistory.length > 1) {
                extramileTrendHtml = generateExtramileTrendGraph(extramileHistory);
            }
        }
        
        // Generate amount fields HTML
        let amountFieldsHtml;
        if (isNewItem) {
            // New item added in this iteration - show as read-only current amount
            amountFieldsHtml = `
                <div class="amount-fields">
                    <div class="amount-field-group new-item-field">
                        <label class="amount-label">
                            ${t('fields.currentAmount')}
                            <span class="new-item-badge">${t('messages.newInIteration')}</span>
                        </label>
                        <input type="text" 
                               class="new-amount-field currency-input"
                               placeholder="0.00" 
                               value="${formatCurrency(item.newAmount !== undefined ? item.newAmount : item.amount)}" 
                               readonly>
                        <div class="new-item-note">
                            <small>${t('messages.newItemNote')}</small>
                        </div>
                    </div>
                </div>
            `;
        } else if (showDualAmounts) {
            // Calculate slider range: Current +/- Available for Raises
            const currentAmount = item.previousAmount || 0;
            let sliderMin = currentAmount;
            let sliderMax = currentAmount;
            
            if (currentIterationExists) {
                const totalCurrentBudget = currentCalculation.items.reduce((sum, it) => 
                    sum + (it.previousAmount || 0), 0);
                const bandwidthPercent = currentCalculation.bandwidthPercent || 0;
                const availableForRaises = totalCurrentBudget * (bandwidthPercent / 100);
                sliderMin = Math.max(0, currentAmount - availableForRaises); // Don't go below 0
                sliderMax = currentAmount + availableForRaises;
            }
            
            const newAmountValue = item.newAmount !== undefined ? item.newAmount : item.amount;
            
            // Show both current (read-only) and new (editable) amounts
            amountFieldsHtml = `
                <div class="amount-fields">
                    <div class="amount-field-group">
                        <label class="amount-label">${t('fields.currentAmount')}</label>
                        <input type="text" 
                               class="previous-amount-field currency-input"
                               value="${formatCurrency(item.previousAmount || 0)}" 
                               readonly>
                    </div>
                    <div class="amount-field-group">
                        <label class="amount-label">${t('fields.newAmount')}</label>
                        <div class="amount-input-with-slider">
                            <input type="text" 
                                   class="new-amount-field currency-input"
                                   placeholder="0.00" 
                                   value="${formatCurrency(newAmountValue)}" 
                                   data-index="${index}"
                                   data-min="${sliderMin}"
                                   data-max="${sliderMax}"
                                   ${isReadOnly || isFired ? 'readonly' : ''}>
                            <input type="range"
                                   class="new-amount-slider"
                                   min="${sliderMin}"
                                   max="${sliderMax}"
                                   step="0.01"
                                   value="${newAmountValue}"
                                   data-index="${index}"
                                   ${isReadOnly || isFired ? 'disabled' : ''}>
                        </div>
                        ${(() => {
                            // Calculate and display system recommendation
                            const recommendation = calculateSystemRecommendation(item, index);
                            const hasIterations = currentCalculation.iterations && currentCalculation.iterations.length > 0;
                            const showRecommendation = hasIterations && !isReadOnly && !isFired;
                            
                            return showRecommendation ? `
                                <div class="system-recommendation">
                                    <label class="recommendation-label">💡 System Recommendation:</label>
                                    <input type="text" 
                                           class="recommendation-field currency-input"
                                           placeholder="$0.00" 
                                           value="${formatCurrency(recommendation)}"
                                           data-index="${index}"
                                           readonly>
                                </div>
                            ` : '';
                        })()}
                        ${percentageChangeHtml}
                    </div>
                </div>
            `;
        } else {
            // Single amount field (for first version or read-only)
            amountFieldsHtml = `
                <input type="text" 
                       class="currency-input"
                       placeholder="0.00" 
                       value="${formatCurrency(item.amount)}" 
                       ${isReadOnly || isFired ? 'readonly' : ''}
                       oninput="${isReadOnly || isFired ? '' : 'formatCurrencyInput(event)'}"
                       onchange="${isReadOnly || isFired ? '' : `updateItemAmount(${index}, parseCurrency(this.value))`}">
            `;
        }
        
        const attributesHtml = item.attributes.length > 0 
            ? item.attributes.map((attr, attrIndex) => `
                <div class="attribute-item" data-attribute-index="${attrIndex}">
                    <div class="attribute-description">
                        <textarea 
                           class="attribute-name-input"
                           placeholder="${t('placeholders.attributeName')}" 
                           ${isReadOnly || isFired ? 'readonly' : ''}
                           data-item-index="${index}"
                           data-attr-index="${attrIndex}">${attr.name || ''}</textarea>
                    </div>
                    <div class="attribute-value-slider">
                        <div class="attribute-value-display">
                            <span class="attribute-value-number ${(attr.value || 0) > 0 ? 'positive' : (attr.value || 0) < 0 ? 'negative' : 'neutral'}">${(attr.value || 0) > 0 ? '+' : ''}${attr.value || 0}</span>
                        </div>
                        <input type="range" 
                               class="extramile-slider"
                               min="-5" 
                               max="5" 
                               step="1" 
                               value="${attr.value || 0}" 
                               ${isReadOnly || isFired ? 'disabled' : ''}
                               data-item-index="${index}"
                               data-attr-index="${attrIndex}">
                        <div class="slider-labels">
                            <span class="label-negative">-5</span>
                            <span class="label-neutral">0</span>
                            <span class="label-positive">+5</span>
                        </div>
                    </div>
                    <button class="remove-attribute-btn" 
                            data-item-index="${index}" 
                            data-attr-index="${attrIndex}"
                            ${isReadOnly || isFired ? 'disabled' : ''}>×</button>
                </div>
            `).join('')
            : `<div class="no-attributes">${t('messages.noAttributes')}</div>`;
        
        return `
            <div class="budget-item ${isFired ? 'fired-employee' : ''} ${item.excludeFromCalculations ? 'excluded-employee' : ''}" data-item-index="${index}">
                ${isFired ? `<div class="fired-badge">🔥 ${t('fields.fired') || 'Fired'}</div>` : ''}
                ${item.excludeFromCalculations && !isFired ? '<div class="excluded-badge">⚠️ Excluded from Calculations</div>' : ''}
                ${item.rehiredInIteration !== undefined && !isFired ? `<div class="rehired-badge" title="Rehired in iteration ${item.rehiredInIteration + 1}${item.firedInIteration !== undefined ? `, was fired in iteration ${item.firedInIteration + 1}` : ''}">🔄 ${t('fields.rehired') || 'Rehired'}</div>` : ''}
                <div class="budget-item-main">
                    <div class="item-left-section">
                        <div class="item-header-info">
                            <div class="avatar-container">
                                <div class="avatar-circle" ${isReadOnly || isFired ? '' : `onclick="triggerAvatarUpload(${index})"`}>
                                    ${avatarHtml}
                                </div>
                                ${!isReadOnly && !isFired && item.avatar ? `<div class="remove-avatar-btn" onclick="removeAvatar(${index}, event)">×</div>` : ''}
                                ${!isReadOnly && !isFired ? `<div class="avatar-upload-btn" onclick="triggerAvatarUpload(${index})">+</div>` : ''}
                                <input type="file" 
                                       class="avatar-input" 
                                       id="avatar-${index}" 
                                       accept="image/*" 
                                       onchange="handleAvatarUpload(${index}, event)">
                            </div>
                            <div class="item-name-title-group">
                                <div class="item-field-wrapper">
                                    <label class="item-field-label">${t('fields.name')}:</label>
                                    <input type="text" 
                                           class="item-name-input"
                                           placeholder="${t('fields.name')}" 
                                           value="${item.name}" 
                                           ${isReadOnly || isFired ? 'readonly' : ''}
                                           onchange="updateItemName(${index}, this.value)">
                                </div>
                                <div class="item-field-wrapper">
                                    <label class="item-field-label">${t('fields.title')}:</label>
                                    <div class="title-id-wrapper">
                                        <select class="item-title-select"
                                                ${isReadOnly || isFired ? 'disabled' : ''}
                                                onchange="updateItemTitle(${index}, this.value)">
                                            <option value="" ${!item.title ? 'selected' : ''}>${t('titleOptions.selectTitle')}</option>
                                            ${getTitleOptions().map(title => `
                                                <option value="${title}" ${item.title === title ? 'selected' : ''}>${title}</option>
                                            `).join('')}
                                        </select>
                                        ${item.id ? `<span class="employee-id" title="Employee ID">ID: ${item.id}</span>` : ''}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="expectations-field">
                            <label class="expectations-label">${t('fields.expectations')}:</label>
                            <div class="expectations-wrapper">
                                <div class="expectations-slider-container">
                                    <div class="expectations-options">
                                        <button class="expectations-option expectations-not-meet ${(item.expectations === 0 || item.expectations === undefined) ? 'active' : ''}" 
                                                ${isReadOnly || isFired ? 'disabled' : ''}
                                                onclick="updateExpectations(${index}, 0)">
                                            <span class="expectations-label-text">${getTranslatedExpectationsLabel(0)}</span>
                                        </button>
                                        <button class="expectations-option expectations-partially-meet ${item.expectations === 1 ? 'active' : ''}" 
                                                ${isReadOnly || isFired ? 'disabled' : ''}
                                                onclick="updateExpectations(${index}, 1)">
                                            <span class="expectations-label-text">${getTranslatedExpectationsLabel(1)}</span>
                                        </button>
                                        <button class="expectations-option expectations-meet ${item.expectations === 2 ? 'active' : ''}" 
                                                ${isReadOnly || isFired ? 'disabled' : ''}
                                                onclick="updateExpectations(${index}, 2)">
                                            <span class="expectations-label-text">${getTranslatedExpectationsLabel(2)}</span>
                                        </button>
                                    </div>
                                </div>
                                <div class="expectations-indicator ${getExpectationsClass(item.expectations !== undefined ? item.expectations : 0)}">
                                    ${getTranslatedExpectationsLabel(item.expectations !== undefined ? item.expectations : 0)}
                                </div>
                            </div>
                        </div>
                        <div class="personal-utilization">
                            <label class="utilization-label">${t('fields.personalUtilization')}:</label>
                            <div class="utilization-wrapper">
                                <input type="range" 
                                       class="utilization-slider"
                                       min="0" 
                                       max="100" 
                                       step="1" 
                                       value="${item.utilization !== undefined ? item.utilization : 0}"
                                       ${isReadOnly || isFired ? 'disabled' : ''}
                                       oninput="updateUtilization(${index}, this.value)">
                                <div class="utilization-value-display">
                                    <span class="utilization-number">${item.utilization !== undefined ? item.utilization : 0}%</span>
                                    <span class="utilization-indicator ${getUtilizationClass(item.utilization, currentCalculation.billableGoal)}">
                                        ${getTranslatedUtilizationLabel(item.utilization, currentCalculation.billableGoal)}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div class="performance-rating">
                            <label class="performance-label">${t('fields.performance')}:</label>
                            <div class="performance-value-display">
                                <span class="performance-number">${item.performance !== undefined ? item.performance.toFixed(1) : '2.0'}</span>
                                <span class="performance-indicator ${getPerformanceClass(item.performance !== undefined ? item.performance : 2.0)}">
                                    ${getPerformanceLabel(item.performance !== undefined ? item.performance : 2.0)}
                                </span>
                            </div>
                            <div class="performance-scale">
                                <input type="range" 
                                       class="performance-slider"
                                       min="0" 
                                       max="4" 
                                       step="0.1" 
                                       value="${item.performance !== undefined ? item.performance : 2.0}"
                                       ${isReadOnly || isFired ? 'disabled' : ''}
                                       oninput="updatePerformance(${index}, this.value)">
                            </div>
                            <div class="performance-scale-labels">
                                <span class="scale-label red" onclick="setPerformanceToLevel(${index}, 0)" ${isReadOnly || isFired ? 'style="cursor: not-allowed"' : 'style="cursor: pointer"'}>${getTranslatedPerformanceLabel(0)}</span>
                                <span class="scale-label orange" onclick="setPerformanceToLevel(${index}, 1)" ${isReadOnly || isFired ? 'style="cursor: not-allowed"' : 'style="cursor: pointer"'}>${getTranslatedPerformanceLabel(1)}</span>
                                <span class="scale-label green" onclick="setPerformanceToLevel(${index}, 2)" ${isReadOnly || isFired ? 'style="cursor: not-allowed"' : 'style="cursor: pointer"'}>${getTranslatedPerformanceLabel(2)}</span>
                                <span class="scale-label blue" onclick="setPerformanceToLevel(${index}, 3)" ${isReadOnly || isFired ? 'style="cursor: not-allowed"' : 'style="cursor: pointer"'}>${getTranslatedPerformanceLabel(3)}</span>
                                <span class="scale-label purple" onclick="setPerformanceToLevel(${index}, 4)" ${isReadOnly || isFired ? 'style="cursor: not-allowed"' : 'style="cursor: pointer"'}>${getTranslatedPerformanceLabel(4)}</span>
                            </div>
                        </div>
                    </div>
                    <div class="item-right-section">
                        ${amountFieldsHtml}
                    </div>
                </div>
                ${performanceTrendHtml || salaryTrendHtml ? `
                <div class="trends-container">
                    ${performanceTrendHtml}
                    ${salaryTrendHtml}
                </div>
                ` : ''}
                ${showDualAmounts && !isFired ? `
                <div class="exclude-section">
                    <label class="exclude-checkbox-label">
                        <input type="checkbox" 
                               class="exclude-checkbox"
                               data-item-index="${index}"
                               ${item.excludeFromCalculations ? 'checked' : ''}
                               ${isReadOnly ? 'disabled' : ''}>
                        <span>${t('fields.excludeFromCalculations')}</span>
                    </label>
                    <div class="exclusion-justification-group" style="display: ${item.excludeFromCalculations ? 'block' : 'none'};">
                        <label>${t('fields.exclusionJustification')} <span class="required">*</span></label>
                        <textarea 
                            class="exclusion-justification-textarea"
                            data-item-index="${index}"
                            placeholder="${t('placeholders.attributeName')}"
                            ${isReadOnly ? 'readonly' : ''}
                            rows="3">${item.exclusionJustification || ''}</textarea>
                        <span class="error-message exclusion-error" style="display: none;">Justification is required when excluding from calculations</span>
                    </div>
                </div>
                ` : ''}
                <div class="attributes-section">
                    <div class="attributes-header">
                        <h4>${t('fields.extramile')}</h4>
                        <button class="add-attribute-btn" onclick="addAttribute(${index})" ${isReadOnly || isFired ? 'disabled' : ''}>${t('buttons.addAttribute')}</button>
                    </div>
                    <div class="attributes-list">
                        ${attributesHtml}
                    </div>
                    ${extramileTrendHtml ? `
                    <div class="extramile-trend-container">
                        ${extramileTrendHtml}
                    </div>
                    ` : ''}
                </div>
                ${!isFired ? `
                <div class="item-actions">
                    <button class="remove-item-btn" onclick="removeItem(${index})" ${isReadOnly ? 'disabled' : ''}>${t('buttons.removeItem')}</button>
                </div>
                ` : ''}
            </div>
        `;
    }).join('');
    
    // Update all item visuals after rendering to show warnings/info on page load
    if (!isReadOnly && currentCalculation.iterations && currentCalculation.iterations.length > 0) {
        setTimeout(() => {
            updateAllItemsVisuals();
        }, 0);
    }
}

// Get performance class based on rating
function getPerformanceClass(rating) {
    if (rating < 0.5) return 'below';
    if (rating < 1.5) return 'partially-meets';
    if (rating < 2.5) return 'meets';
    if (rating < 3.5) return 'exceeds';
    return 'significantly-exceeds';
}

// Get performance label based on rating
function getPerformanceLabel(rating) {
    if (rating < 0.5) return getTranslatedPerformanceLabel(0);
    if (rating < 1.5) return getTranslatedPerformanceLabel(1);
    if (rating < 2.5) return getTranslatedPerformanceLabel(2);
    if (rating < 3.5) return getTranslatedPerformanceLabel(3);
    return getTranslatedPerformanceLabel(4);
}

// Get utilization class based on comparison with billable goal
function getUtilizationClass(utilization, billableGoal) {
    const util = utilization || 0;
    const goal = billableGoal || 0;
    
    if (util >= goal) return 'meets';
    if (util >= goal - 10) return 'partially-meets';
    return 'not-meets';
}

// Get utilization label based on comparison with billable goal
function getUtilizationLabel(utilization, billableGoal) {
    return getTranslatedUtilizationLabel(utilization, billableGoal);
}

// Update utilization
function updateUtilization(index, value) {
    const item = currentCalculation.items[index];
    if (isReadOnly || item.fired) return;
    
    const utilValue = parseInt(value);
    item.utilization = utilValue;
    
    // Update the display
    const itemElement = document.querySelector(`[data-item-index="${index}"]`);
    if (itemElement) {
        const numberDisplay = itemElement.querySelector('.utilization-number');
        const indicatorDisplay = itemElement.querySelector('.utilization-indicator');
        
        if (numberDisplay) {
            numberDisplay.textContent = utilValue + '%';
        }
        
        if (indicatorDisplay) {
            indicatorDisplay.className = `utilization-indicator ${getUtilizationClass(utilValue, currentCalculation.billableGoal)}`;
            indicatorDisplay.textContent = getUtilizationLabel(utilValue, currentCalculation.billableGoal);
        }
    }
    
    // Update ALL recommendations (this employee's change affects others' budget shares)
    updateAllItemsVisuals();
    
    triggerAutoSave();
}

// Update all utilization indicators when billable goal changes
function updateAllUtilizationIndicators() {
    currentCalculation.items.forEach((item, index) => {
        const itemElement = document.querySelector(`[data-item-index="${index}"]`);
        if (itemElement) {
            const indicatorDisplay = itemElement.querySelector('.utilization-indicator');
            if (indicatorDisplay) {
                const util = item.utilization || 0;
                indicatorDisplay.className = `utilization-indicator ${getUtilizationClass(util, currentCalculation.billableGoal)}`;
                indicatorDisplay.textContent = getUtilizationLabel(util, currentCalculation.billableGoal);
            }
        }
    });
}

// Calculate salary percentile based on title for a specific amount
function calculateSalaryPercentile(item, useCurrentAmount = false) {
    const title = item.title;
    const amount = useCurrentAmount ? 
        (item.previousAmount || item.amount) : 
        (item.newAmount !== undefined ? item.newAmount : item.amount);
    
    if (!title || amount === 0) {
        return { percentile: null, label: 'N/A', class: 'grey' };
    }
    
    // Get all salaries for the same title (INCLUDING current item for proper percentile calculation)
    const sameTitleSalaries = currentCalculation.items
        .filter(it => it.title === title)
        .map(it => {
            if (useCurrentAmount) {
                return it.previousAmount || it.amount;
            } else {
                return it.newAmount !== undefined ? it.newAmount : it.amount;
            }
        })
        .filter(amt => amt > 0)
        .sort((a, b) => a - b);
    
    if (sameTitleSalaries.length === 0) {
        return { percentile: null, label: 'N/A', class: 'grey' };
    }
    
    if (sameTitleSalaries.length === 1) {
        return { percentile: null, label: 'Only one', class: 'grey' };
    }
    
    // Count how many are below this salary
    const belowCount = sameTitleSalaries.filter(sal => sal < amount).length;
    const percentile = (belowCount / sameTitleSalaries.length) * 100;
    
    // Calculate percentile boundaries for proper classification
    const p25Index = Math.ceil(sameTitleSalaries.length * 0.25) - 1;
    const p50Index = Math.ceil(sameTitleSalaries.length * 0.50) - 1;
    const p75Index = Math.ceil(sameTitleSalaries.length * 0.75) - 1;
    
    const p25 = sameTitleSalaries[Math.max(0, p25Index)];
    const p50 = sameTitleSalaries[Math.max(0, p50Index)];
    const p75 = sameTitleSalaries[Math.max(0, p75Index)];
    
    // Determine label and class based on actual percentile boundaries
    let label, cssClass;
    // Since we're comparing against all employees with same title, 
    // the salary should always fall within min-max range
    if (amount <= p25) {
        label = '0-25%';
        cssClass = 'red';
    } else if (amount <= p50) {
        label = '25-50%';
        cssClass = 'yellow';
    } else if (amount <= p75) {
        label = '50-75%';
        cssClass = 'green';
    } else {
        label = '75-100%';
        cssClass = 'green';
    }
    
    return { percentile, label, class: cssClass };
}

// Generate visual percentile bar chart
function generatePercentileBar(item, useCurrentAmount = false) {
    const title = item.title;
    if (!title) {
        return '<div class="percentile-bar-empty">No title selected</div>';
    }
    
    const amount = useCurrentAmount ? 
        (item.previousAmount || item.amount) : 
        (item.newAmount !== undefined ? item.newAmount : item.amount);
    
    // Get all salaries for the same title
    const sameTitleSalaries = currentCalculation.items
        .filter(it => it.title === title)
        .map(it => {
            if (useCurrentAmount) {
                return it.previousAmount || it.amount;
            } else {
                return it.newAmount !== undefined ? it.newAmount : it.amount;
            }
        })
        .filter(amt => amt > 0)
        .sort((a, b) => a - b);
    
    if (sameTitleSalaries.length === 0) {
        return '<div class="percentile-bar-empty">No data</div>';
    }
    
    // Debug logging
    console.log(`Percentile calculation for ${title} (${useCurrentAmount ? 'Current' : 'New'}):`, {
        salaries: sameTitleSalaries,
        currentAmount: amount,
        itemName: item.name
    });
    
    // Calculate percentile boundaries
    const min = sameTitleSalaries[0];
    const max = sameTitleSalaries[sameTitleSalaries.length - 1];
    const p25Index = Math.ceil(sameTitleSalaries.length * 0.25) - 1;
    const p50Index = Math.ceil(sameTitleSalaries.length * 0.50) - 1;
    const p75Index = Math.ceil(sameTitleSalaries.length * 0.75) - 1;
    
    const p25 = sameTitleSalaries[Math.max(0, p25Index)];
    const p50 = sameTitleSalaries[Math.max(0, p50Index)];
    const p75 = sameTitleSalaries[Math.max(0, p75Index)];
    
    console.log(`Boundaries for ${title}:`, { min, p25, p50, p75, max });
    
    // Determine which range the current amount falls into (using same logic as calculateSalaryPercentile)
    let activeRange = '';
    if (amount <= p25) {
        activeRange = '0-25';
    } else if (amount <= p50) {
        activeRange = '25-50';
    } else if (amount <= p75) {
        activeRange = '50-75';
    } else {
        activeRange = '75-100';
    }
    
    return `
        <div class="percentile-bar-container">
            <div class="percentile-amounts">
                ${min !== p25 ? `<span class="percentile-amount">${formatCurrency(min)}</span>` : ''}
                ${(p25 !== p50 && p25 !== min) ? `<span class="percentile-amount">${formatCurrency(p25)}</span>` : ''}
                ${(p50 !== p25 && p50 !== p75) ? `<span class="percentile-amount">${formatCurrency(p50)}</span>` : ''}
                ${(p75 !== p50 && p75 !== max) ? `<span class="percentile-amount">${formatCurrency(p75)}</span>` : ''}
                ${p75 !== max ? `<span class="percentile-amount">${formatCurrency(max)}</span>` : ''}
                ${min === max ? `<span class="percentile-amount">${formatCurrency(min)}</span>` : ''}
            </div>
            <div class="percentile-amounts-highlight">
                <span class="percentile-amount-current active">${formatCurrency(amount)}</span>
            </div>
            <div class="percentile-bar">
                <div class="percentile-segment ${activeRange === '0-25' ? 'active' : ''}" data-range="0-25">
                    <span class="percentile-label-small">0-25</span>
                </div>
                <div class="percentile-segment ${activeRange === '25-50' ? 'active' : ''}" data-range="25-50">
                    <span class="percentile-label-small">25-50</span>
                </div>
                <div class="percentile-segment ${activeRange === '50-75' ? 'active' : ''}" data-range="50-75">
                    <span class="percentile-label-small">50-75</span>
                </div>
                <div class="percentile-segment ${activeRange === '75-100' ? 'active' : ''}" data-range="75-100">
                    <span class="percentile-label-small">75-100</span>
                </div>
            </div>
        </div>
    `;
}

// Format currency helper
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'decimal',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount) + ' EUR';
}

// Update performance rating
function updatePerformance(index, rating) {
    const item = currentCalculation.items[index];
    if (isReadOnly || item.fired) return;
    
    const ratingValue = parseFloat(rating);
    item.performance = ratingValue;
    
    // Update the display
    const itemElement = document.querySelector(`[data-item-index="${index}"]`);
    if (itemElement) {
        const numberDisplay = itemElement.querySelector('.performance-number');
        const indicatorDisplay = itemElement.querySelector('.performance-indicator');
        
        if (numberDisplay) {
            numberDisplay.textContent = ratingValue.toFixed(1);
        }
        
        if (indicatorDisplay) {
            indicatorDisplay.className = `performance-indicator ${getPerformanceClass(ratingValue)}`;
            indicatorDisplay.textContent = getPerformanceLabel(ratingValue);
        }
    }
    
    // Update ALL recommendations (this employee's change affects others' budget shares)
    updateAllItemsVisuals();
    
    triggerAutoSave();
}

// Set performance to a specific level (0-4)
function setPerformanceToLevel(index, level) {
    const item = currentCalculation.items[index];
    if (isReadOnly || item.fired) return;
    
    // Map level to midpoint values for better UX
    const levelValues = {
        0: 0.25,   // Below
        1: 1.0,    // Partially meets
        2: 2.0,    // Meets expectations
        3: 3.0,    // Exceeds
        4: 3.75    // Significantly exceeds
    };
    
    const ratingValue = levelValues[level] || 2.0;
    currentCalculation.items[index].performance = ratingValue;
    
    // Update the slider and display
    const itemElement = document.querySelector(`[data-item-index="${index}"]`);
    if (itemElement) {
        const slider = itemElement.querySelector('.performance-slider');
        const numberDisplay = itemElement.querySelector('.performance-number');
        const indicatorDisplay = itemElement.querySelector('.performance-indicator');
        
        if (slider) {
            slider.value = ratingValue;
        }
        
        if (numberDisplay) {
            numberDisplay.textContent = ratingValue.toFixed(1);
        }
        
        if (indicatorDisplay) {
            indicatorDisplay.className = `performance-indicator ${getPerformanceClass(ratingValue)}`;
            indicatorDisplay.textContent = getPerformanceLabel(ratingValue);
        }
    }
    
    // Update the performance trend chart to show current value
    updateItemVisuals(index);
    
    triggerAutoSave();
}

// Add new item
// Show New Hire modal
async function showNewHireModal() {
    return new Promise((resolve) => {
        // Get list of fired employees from all iterations (including current)
        const firedEmployees = [];
        const seenIds = new Set();
        
        // Check current items
        if (currentCalculation.items) {
            currentCalculation.items.forEach(item => {
                if (item.fired === true && !seenIds.has(item.id)) {
                    firedEmployees.push(item);
                    seenIds.add(item.id);
                }
            });
        }
        
        // Check historical iterations
        if (currentCalculation.iterations) {
            currentCalculation.iterations.forEach(iteration => {
                if (iteration.items) {
                    iteration.items.forEach(item => {
                        if (item.fired === true && !seenIds.has(item.id)) {
                            firedEmployees.push(item);
                            seenIds.add(item.id);
                        }
                    });
                }
            });
        }
        
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';

        overlay.innerHTML = `
            <div class="modal-box new-hire-modal">
                <div class="modal-header">
                    <div class="modal-icon info">👤</div>
                    <h3 class="modal-title">${t('newHire.title')}</h3>
                </div>
                <div class="modal-body">
                    <form id="newHireForm" class="new-hire-form">
                        <div class="form-group hire-type-group">
                            <label>${t('newHire.hireType') || 'Hire Type'} <span class="required">*</span></label>
                            <div class="hire-type-selector">
                                <label class="hire-type-option">
                                    <input type="radio" name="hireType" value="new" checked>
                                    <span class="hire-type-label">👤 ${t('newHire.newHire') || 'New Hire'}</span>
                                </label>
                                <label class="hire-type-option ${firedEmployees.length === 0 ? 'disabled' : ''}">
                                    <input type="radio" name="hireType" value="rehire" ${firedEmployees.length === 0 ? 'disabled' : ''}>
                                    <span class="hire-type-label">🔄 ${t('newHire.rehire') || 'Rehire Ex-Employee'}</span>
                                </label>
                            </div>
                        </div>
                        
                        <div class="form-group" id="exEmployeeGroup" style="display: none;">
                            <label for="exEmployee">${t('newHire.selectExEmployee') || 'Select Ex-Employee'} <span class="required">*</span></label>
                            <select id="exEmployee" class="form-input">
                                <option value="">${t('newHire.selectExEmployeePlaceholder') || 'Choose an ex-employee...'}</option>
                                ${firedEmployees.map(emp => `
                                    <option value="${emp.id}" 
                                            data-name="${emp.name}" 
                                            data-title="${emp.title}" 
                                            data-avatar="${emp.avatar || ''}" 
                                            data-amount="${emp.amount || emp.newAmount || 0}">
                                        ${emp.name} - ${emp.title} (${t('fields.fired') || 'Fired'})
                                    </option>
                                `).join('')}
                            </select>
                            <span class="error-message" id="exEmployeeError"></span>
                        </div>
                        
                        <div class="form-group avatar-upload-group" id="avatarGroup">
                            <label>${t('fields.avatar')}</label>
                            <div class="new-hire-avatar-container">
                                <div class="new-hire-avatar-preview" id="avatarPreview">
                                    <span class="avatar-placeholder-large">?</span>
                                </div>
                                <div class="avatar-upload-controls">
                                    <input type="file" 
                                           id="hireAvatar" 
                                           class="avatar-file-input" 
                                           accept="image/*"
                                           style="display: none;">
                                    <button type="button" class="upload-avatar-btn" id="uploadAvatarBtn">
                                        📷 ${t('buttons.uploadAvatar') || 'Upload Photo'}
                                    </button>
                                    <button type="button" class="remove-avatar-btn-modal" id="removeAvatarBtn" style="display: none;">
                                        ✕ ${t('buttons.removeAvatar') || 'Remove'}
                                    </button>
                                </div>
                            </div>
                        </div>
                        
                        <div class="form-group" id="nameGroup">
                            <label for="hireName">${t('newHire.nameLabel')} <span class="required">*</span></label>
                            <input type="text" 
                                   id="hireName" 
                                   class="form-input" 
                                   placeholder="${t('newHire.namePlaceholder')}" 
                                   required>
                            <span class="error-message" id="nameError"></span>
                        </div>
                        
                        <div class="form-group" id="titleGroup">
                            <label for="hireTitle">${t('newHire.titleLabel')} <span class="required">*</span></label>
                            <select id="hireTitle" class="form-input" required>
                                <option value="">${t('newHire.titlePlaceholder')}</option>
                                ${getTitleOptions().map(title => `<option value="${title}">${title}</option>`).join('')}
                            </select>
                            <span class="error-message" id="titleError"></span>
                        </div>
                        
                        <div class="form-group" id="amountGroup">
                            <label for="hireAmount">${t('newHire.amountLabel')} <span class="required">*</span></label>
                            <input type="text" 
                                   id="hireAmount" 
                                   class="form-input currency-input" 
                                   placeholder="${t('newHire.amountPlaceholder')}" 
                                   required>
                            <span class="error-message" id="amountError"></span>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button class="modal-btn modal-btn-secondary" id="cancelBtn">
                        ${t('newHire.cancelButton')}
                    </button>
                    <button class="modal-btn modal-btn-primary" id="submitBtn">
                        ${t('newHire.submitButton')}
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(overlay);

        // Get form elements
        const form = overlay.querySelector('#newHireForm');
        const hireTypeRadios = overlay.querySelectorAll('input[name="hireType"]');
        const exEmployeeGroup = overlay.querySelector('#exEmployeeGroup');
        const exEmployeeSelect = overlay.querySelector('#exEmployee');
        const nameGroup = overlay.querySelector('#nameGroup');
        const titleGroup = overlay.querySelector('#titleGroup');
        const amountGroup = overlay.querySelector('#amountGroup');
        const avatarGroup = overlay.querySelector('#avatarGroup');
        const nameInput = overlay.querySelector('#hireName');
        const titleInput = overlay.querySelector('#hireTitle');
        const amountInput = overlay.querySelector('#hireAmount');
        const avatarInput = overlay.querySelector('#hireAvatar');
        const avatarPreview = overlay.querySelector('#avatarPreview');
        const uploadAvatarBtn = overlay.querySelector('#uploadAvatarBtn');
        const removeAvatarBtn = overlay.querySelector('#removeAvatarBtn');
        const cancelBtn = overlay.querySelector('#cancelBtn');
        const submitBtn = overlay.querySelector('#submitBtn');

        let avatarDataUrl = null;
        let selectedExEmployeeId = null;

        // Handle hire type change
        hireTypeRadios.forEach(radio => {
            radio.addEventListener('change', (e) => {
                const isRehire = e.target.value === 'rehire';
                
                if (isRehire) {
                    // Show ex-employee selector, hide other fields initially
                    exEmployeeGroup.style.display = 'block';
                    nameGroup.style.display = 'none';
                    titleGroup.style.display = 'none';
                    amountGroup.style.display = 'none';
                    avatarGroup.style.display = 'none';
                    
                    // Focus on ex-employee selector
                    setTimeout(() => exEmployeeSelect.focus(), 100);
                } else {
                    // Show all fields, hide ex-employee selector
                    exEmployeeGroup.style.display = 'none';
                    nameGroup.style.display = 'block';
                    titleGroup.style.display = 'block';
                    amountGroup.style.display = 'block';
                    avatarGroup.style.display = 'block';
                    
                    // Clear selections
                    exEmployeeSelect.value = '';
                    selectedExEmployeeId = null;
                    
                    // Reset form
                    nameInput.value = '';
                    titleInput.value = '';
                    amountInput.value = '';
                    avatarDataUrl = null;
                    updateAvatarPlaceholder();
                    
                    // Focus on name input
                    setTimeout(() => nameInput.focus(), 100);
                }
            });
        });
        
        // Handle ex-employee selection
        exEmployeeSelect.addEventListener('change', (e) => {
            const selectedOption = e.target.selectedOptions[0];
            if (selectedOption.value) {
                selectedExEmployeeId = selectedOption.value;
                const empName = selectedOption.dataset.name;
                const empTitle = selectedOption.dataset.title;
                const empAvatar = selectedOption.dataset.avatar;
                const empAmount = selectedOption.dataset.amount;
                
                // Pre-fill form with ex-employee data
                nameInput.value = empName;
                titleInput.value = empTitle;
                
                // Pre-fill amount if available
                if (empAmount) {
                    amountInput.value = formatCurrency(parseFloat(empAmount));
                }
                
                // Load avatar if exists
                if (empAvatar && empAvatar !== 'undefined' && empAvatar !== '') {
                    avatarDataUrl = empAvatar;
                    avatarPreview.innerHTML = `<img src="${empAvatar}" alt="Avatar" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">`;
                    removeAvatarBtn.style.display = 'inline-block';
                } else {
                    avatarDataUrl = null;
                    updateAvatarPlaceholder();
                    removeAvatarBtn.style.display = 'none';
                }
                
                // Show other fields
                nameGroup.style.display = 'block';
                titleGroup.style.display = 'block';
                amountGroup.style.display = 'block';
                avatarGroup.style.display = 'block';
                
                // Focus on amount field
                setTimeout(() => amountInput.focus(), 100);
            } else {
                // Hide fields if no selection
                nameGroup.style.display = 'none';
                titleGroup.style.display = 'none';
                amountGroup.style.display = 'none';
                avatarGroup.style.display = 'none';
                selectedExEmployeeId = null;
            }
        });

        // Avatar upload handling
        uploadAvatarBtn.addEventListener('click', () => {
            avatarInput.click();
        });

        avatarInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                if (file.size > 5 * 1024 * 1024) { // 5MB limit
                    alert('Image file is too large. Maximum size is 5MB.');
                    return;
                }

                const reader = new FileReader();
                reader.onload = (event) => {
                    avatarDataUrl = event.target.result;
                    avatarPreview.innerHTML = `<img src="${avatarDataUrl}" alt="Avatar" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">`;
                    removeAvatarBtn.style.display = 'inline-block';
                    
                    // Update placeholder with first letter when name is entered
                    updateAvatarPlaceholder();
                };
                reader.readAsDataURL(file);
            }
        });

        removeAvatarBtn.addEventListener('click', () => {
            avatarDataUrl = null;
            avatarInput.value = '';
            updateAvatarPlaceholder();
            removeAvatarBtn.style.display = 'none';
        });

        // Update avatar placeholder based on name
        function updateAvatarPlaceholder() {
            if (!avatarDataUrl) {
                const firstLetter = nameInput.value.trim() ? nameInput.value.trim().charAt(0).toUpperCase() : '?';
                avatarPreview.innerHTML = `<span class="avatar-placeholder-large">${firstLetter}</span>`;
            }
        }

        nameInput.addEventListener('input', updateAvatarPlaceholder);

        // Format currency input
        amountInput.addEventListener('input', formatCurrencyInput);

        // Focus first field
        setTimeout(() => nameInput.focus(), 100);

        // Validation function
        function validate() {
            let isValid = true;
            
            // Clear previous errors
            overlay.querySelectorAll('.error-message').forEach(el => el.textContent = '');
            overlay.querySelectorAll('.form-input').forEach(el => el.classList.remove('error'));

            // Get selected hire type
            const selectedHireType = overlay.querySelector('input[name="hireType"]:checked').value;
            
            // If rehire, validate ex-employee selection
            if (selectedHireType === 'rehire') {
                if (!exEmployeeSelect.value) {
                    overlay.querySelector('#exEmployeeError').textContent = t('newHire.validationExEmployee') || 'Please select an ex-employee';
                    exEmployeeSelect.classList.add('error');
                    isValid = false;
                    return isValid; // Stop here if no ex-employee selected
                }
            }

            // Validate name
            if (!nameInput.value.trim()) {
                overlay.querySelector('#nameError').textContent = t('newHire.validationName');
                nameInput.classList.add('error');
                isValid = false;
            }

            // Validate title
            if (!titleInput.value) {
                overlay.querySelector('#titleError').textContent = t('newHire.validationTitle');
                titleInput.classList.add('error');
                isValid = false;
            }

            // Validate amount
            const amount = parseCurrency(amountInput.value);
            if (isNaN(amount) || amount <= 0) {
                overlay.querySelector('#amountError').textContent = t('newHire.validationAmount');
                amountInput.classList.add('error');
                isValid = false;
            }

            return isValid;
        }

        // Cancel handler
        cancelBtn.addEventListener('click', () => {
            closeModal();
            resolve(null);
        });

        // Submit handler
        submitBtn.addEventListener('click', () => {
            if (validate()) {
                const selectedHireType = overlay.querySelector('input[name="hireType"]:checked').value;
                const data = {
                    name: nameInput.value.trim(),
                    title: titleInput.value,
                    amount: parseCurrency(amountInput.value),
                    avatar: avatarDataUrl,
                    isRehire: selectedHireType === 'rehire',
                    rehireEmployeeId: selectedHireType === 'rehire' ? selectedExEmployeeId : null
                };
                closeModal();
                resolve(data);
            }
        });

        // Form submit handler (Enter key)
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            if (validate()) {
                const selectedHireType = overlay.querySelector('input[name="hireType"]:checked').value;
                const data = {
                    name: nameInput.value.trim(),
                    title: titleInput.value,
                    amount: parseCurrency(amountInput.value),
                    avatar: avatarDataUrl,
                    isRehire: selectedHireType === 'rehire',
                    rehireEmployeeId: selectedHireType === 'rehire' ? selectedExEmployeeId : null
                };
                closeModal();
                resolve(data);
            }
        });

        // Close on overlay click
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                closeModal();
                resolve(null);
            }
        });

        // Close on Escape
        const escapeHandler = (e) => {
            if (e.key === 'Escape') {
                closeModal();
                resolve(null);
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);

        function closeModal() {
            overlay.style.animation = 'fadeOut 0.2s ease';
            setTimeout(() => {
                if (overlay.parentNode) {
                    overlay.parentNode.removeChild(overlay);
                }
            }, 200);
        }

        // Animate in
        setTimeout(() => {
            const box = overlay.querySelector('.modal-box');
            if (box) {
                box.style.animation = 'slideUp 0.3s ease';
            }
        }, 10);
    });
}

async function addItem() {
    const newHireData = await showNewHireModal();
    
    if (!newHireData) {
        return; // User cancelled
    }
    
    if (!currentCalculation.items) {
        currentCalculation.items = [];
    }
    
    // Check if this is a rehire
    if (newHireData.isRehire && newHireData.rehireEmployeeId) {
        // Find the fired employee and un-fire them
        const exEmployee = currentCalculation.items.find(item => item.id === newHireData.rehireEmployeeId);
        if (exEmployee) {
            // Un-fire the employee
            exEmployee.fired = false;
            delete exEmployee.firedInIteration;
            
            // Update their details
            exEmployee.name = newHireData.name;
            exEmployee.title = newHireData.title;
            exEmployee.amount = newHireData.amount;
            
            // Update avatar if provided
            if (newHireData.avatar) {
                exEmployee.avatar = newHireData.avatar;
            }
            
            // Mark when they were rehired
            exEmployee.rehiredInIteration = currentCalculation.iterations ? currentCalculation.iterations.length : 0;
            
            // Reset their current iteration data
            exEmployee.newAmount = newHireData.amount;
            exEmployee.previousAmount = 0; // They're like a new hire for this iteration
            exEmployee.attributes = []; // Clear extramile
            
            renderItems();
            updateSummary();
            triggerAutoSave();
            return;
        }
    }
    
    // Regular new hire
    const newItem = {
        id: generateEmployeeId(),
        name: newHireData.name,
        title: newHireData.title,
        amount: newHireData.amount,
        attributes: [],
        performance: 2.0,
        expectations: 0,
        utilization: 0,
        hiredInIteration: currentCalculation.iterations ? currentCalculation.iterations.length : 0
    };
    
    // Add avatar if provided
    if (newHireData.avatar) {
        newItem.avatar = newHireData.avatar;
    }
    
    currentCalculation.items.push(newItem);
    
    renderItems();
    updateSummary();
    triggerAutoSave();
}

// Update item name
function updateItemName(index, name) {
    const item = currentCalculation.items[index];
    if (isReadOnly || item.fired) return;
    
    item.name = name;
    updateSummary();
    triggerAutoSave();
    // Re-render to update avatar placeholder
    renderItems();
}

// Update item title
function updateItemTitle(index, title) {
    const item = currentCalculation.items[index];
    if (isReadOnly || item.fired) return;
    
    item.title = title;
    // Recalculate percentiles for all items since title distribution changed
    updateAllItemsVisuals();
    triggerAutoSave();
}

// Update item expectations
function updateExpectations(index, level) {
    const item = currentCalculation.items[index];
    if (isReadOnly || item.fired) return;
    
    item.expectations = level;
    // Update the visual indicator
    const itemElement = document.querySelectorAll('.budget-item')[index];
    if (itemElement) {
        const indicator = itemElement.querySelector('.expectations-indicator');
        if (indicator) {
            indicator.className = `expectations-indicator ${getExpectationsClass(level)}`;
            indicator.textContent = getTranslatedExpectationsLabel(level);
        }
        // Update active state on buttons
        const options = itemElement.querySelectorAll('.expectations-option');
        options.forEach((option, i) => {
            if (i === level) {
                option.classList.add('active');
            } else {
                option.classList.remove('active');
            }
        });
    }
    
    // Update ALL recommendations (this employee's change affects others' budget shares)
    updateAllItemsVisuals();
    
    triggerAutoSave();
}

// Update item amount
function updateItemAmount(index, amount) {
    currentCalculation.items[index].amount = parseFloat(amount) || 0;
    updateSummary();
    triggerAutoSave();
}

// Update item new amount (for iterations)
function updateItemNewAmount(index, amount) {
    const parsedAmount = parseFloat(amount) || 0;
    console.log(`updateItemNewAmount called: index=${index}, amount=${amount}, parsed=${parsedAmount}`);
    currentCalculation.items[index].newAmount = parsedAmount;
    currentCalculation.items[index].amount = parsedAmount; // Keep in sync
    console.log(`Updated item:`, {
        name: currentCalculation.items[index].name,
        amount: currentCalculation.items[index].amount,
        newAmount: currentCalculation.items[index].newAmount
    });
    
    // Update slider range if amount is outside current min/max
    const item = currentCalculation.items[index];
    const currentAmount = item.previousAmount || 0;
    const itemElement = document.querySelector(`[data-item-index="${index}"]`);
    
    if (itemElement) {
        const slider = itemElement.querySelector('.new-amount-slider');
        const numberInput = itemElement.querySelector('.new-amount-field');
        
        if (slider) {
            let sliderMin = parseFloat(slider.min);
            let sliderMax = parseFloat(slider.max);
            
            // Adjust min if amount is lower
            if (parsedAmount < sliderMin) {
                sliderMin = parsedAmount;
                slider.min = sliderMin;
                numberInput.min = sliderMin;
            }
            
            // Adjust max if amount is higher
            if (parsedAmount > sliderMax) {
                sliderMax = parsedAmount;
                slider.max = sliderMax;
                numberInput.max = sliderMax;
            }
            
            slider.value = parsedAmount;
        }
        
        // Update the input field with formatted currency
        if (numberInput) {
            numberInput.value = formatCurrency(parsedAmount);
        }
    }
    
    updateSummary();
    triggerAutoSave();
    
    // Update all items' visuals since budget availability affects everyone
    updateAllItemsVisuals();
}

// Update from slider
function updateItemNewAmountFromSlider(index, amount) {
    const parsedAmount = parseFloat(amount) || 0;
    currentCalculation.items[index].newAmount = parsedAmount;
    currentCalculation.items[index].amount = parsedAmount; // Keep in sync
    
    // Sync number input with slider and format as currency
    const itemElement = document.querySelector(`[data-item-index="${index}"]`);
    if (itemElement) {
        const numberInput = itemElement.querySelector('.new-amount-field');
        if (numberInput) {
            numberInput.value = formatCurrency(parsedAmount);
        }
    }
    
    updateSummary();
    triggerAutoSave();
    
    // Update all items' visuals since budget availability affects everyone
    updateAllItemsVisuals();
}

// Update all items' visuals (percentages and trends)
function updateAllItemsVisuals() {
    currentCalculation.items.forEach((item, index) => {
        updateItemVisuals(index);
        updateSliderRange(index);
    });
    
    // Verify that all system recommendations sum to 100% of available budget
    verifyRecommendationsTotal();
}

// Verify that system recommendations sum to exactly 100% of available budget
function verifyRecommendationsTotal() {
    const hasIterations = currentCalculation.iterations && currentCalculation.iterations.length > 0;
    if (!hasIterations) return;
    
    const bandwidthPercent = currentCalculation.bandwidthPercent || 0;
    if (bandwidthPercent === 0) return;
    
    // Calculate total available budget
    const totalCurrentBudget = currentCalculation.items.reduce((sum, it) => 
        sum + (it.previousAmount || 0), 0);
    const availableForRaises = totalCurrentBudget * (bandwidthPercent / 100);
    
    // Calculate sum of all recommendations
    let totalRecommendedRaises = 0;
    const eligibleItems = currentCalculation.items.filter(it => 
        it.previousAmount && it.previousAmount > 0 && !it.fired && !it.excludeFromCalculations
    );
    
    eligibleItems.forEach((item, index) => {
        const recommendation = calculateSystemRecommendation(item, index);
        const raise = recommendation - item.previousAmount;
        totalRecommendedRaises += raise;
    });
    
    const percentUsed = (totalRecommendedRaises / availableForRaises) * 100;
    
    console.log('=== SYSTEM RECOMMENDATIONS BUDGET VERIFICATION ===');
    console.log(`Total Available Budget for Raises: $${availableForRaises.toFixed(2)}`);
    console.log(`Sum of All Recommended Raises: $${totalRecommendedRaises.toFixed(2)}`);
    console.log(`Percentage Used: ${percentUsed.toFixed(2)}%`);
    console.log(`Budget Balance: ${percentUsed === 100 ? '✓ PERFECT (100%)' : (Math.abs(100 - percentUsed) < 0.01 ? '✓ OK (rounding)' : '⚠ MISMATCH')}`);
    console.log('===================================================');
}

// Update slider range for a specific item based on current bandwidth
function updateSliderRange(index) {
    const item = currentCalculation.items[index];
    const itemElement = document.querySelector(`[data-item-index="${index}"]`);
    if (!itemElement) return;
    
    const slider = itemElement.querySelector('.new-amount-slider');
    const numberInput = itemElement.querySelector('.new-amount-field');
    if (!slider || !numberInput) return;
    
    // Calculate new range: Current +/- Available for Raises
    const currentAmount = item.previousAmount || 0;
    const hasIterations = currentCalculation.iterations && currentCalculation.iterations.length > 0;
    
    if (!hasIterations) return;
    
    const totalCurrentBudget = currentCalculation.items.reduce((sum, it) => 
        sum + (it.previousAmount || 0), 0);
    const bandwidthPercent = currentCalculation.bandwidthPercent || 0;
    const availableForRaises = totalCurrentBudget * (bandwidthPercent / 100);
    
    const newMin = Math.max(0, currentAmount - availableForRaises);
    const newMax = currentAmount + availableForRaises;
    
    // Get current value from the actual data, not from the slider
    const currentValue = item.newAmount !== undefined ? item.newAmount : (item.amount || currentAmount);
    
    // Expand slider range if current value is outside the bandwidth range
    let finalMin = newMin;
    let finalMax = newMax;
    
    if (currentValue < newMin) {
        finalMin = currentValue;
    }
    if (currentValue > newMax) {
        finalMax = currentValue;
    }
    
    // Update slider and input ranges
    slider.min = finalMin;
    slider.max = finalMax;
    
    // Update slider and input with the actual value (don't clamp it)
    slider.value = currentValue;
    numberInput.value = formatCurrency(currentValue);
}

// Update percentage and trend graph for a specific item
function updateItemVisuals(index) {
    const item = currentCalculation.items[index];
    const itemElement = document.querySelector(`[data-item-index="${index}"]`);
    if (!itemElement) return;
    
    // Calculate percentage change
    const prevAmount = item.previousAmount || 0;
    const newAmount = item.newAmount !== undefined ? item.newAmount : item.amount;
    const diff = newAmount - prevAmount;
    const percentChange = prevAmount !== 0 ? ((diff / prevAmount) * 100) : 0;
    
    // Calculate % of available raises budget
    const hasIterations = currentCalculation.iterations && currentCalculation.iterations.length > 0;
    let percentOfRaisesBudget = 0;
    let availableForRaises = 0;
    
    if (hasIterations) {
        // Calculate total current budget and available for raises
        // Include ALL employees (even excluded ones) in total budget calculation
        const totalCurrentBudget = currentCalculation.items.reduce((sum, it) => {
            return sum + (it.previousAmount || 0);
        }, 0);
        const bandwidthPercent = currentCalculation.bandwidthPercent || 0;
        availableForRaises = totalCurrentBudget * (bandwidthPercent / 100);
        
        // Calculate what % of raises budget this person's raise/reduction is
        // Don't calculate for excluded employees - they don't affect the budget
        if (!item.excludeFromCalculations && availableForRaises > 0 && diff !== 0) {
            percentOfRaisesBudget = (diff / availableForRaises) * 100;
        }
    }
    
    let changeClass = 'neutral';
    let changeSymbol = '';
    if (percentChange > 0) {
        changeClass = 'increase';
        changeSymbol = '↑';
    } else if (percentChange < 0) {
        changeClass = 'decrease';
        changeSymbol = '↓';
    }
    
    // Color coding for % from previous
    // Base the color coding on the bandwidth percentage
    const bandwidthPercent = currentCalculation.bandwidthPercent || 0;
    let previousPercentClass = 'green';
    const absPercentChange = Math.abs(percentChange);
    
    if (percentChange < 0) {
        // Any negative change is red (salary reduction)
        previousPercentClass = 'red';
    } else if (percentChange >= 0 && percentChange <= (bandwidthPercent * 0.5)) {
        // 0 to 50% of bandwidth = green (below average raise)
        previousPercentClass = 'green';
    } else if (percentChange > (bandwidthPercent * 0.5) && percentChange <= bandwidthPercent) {
        // 50% to 100% of bandwidth = green (average raise)
        previousPercentClass = 'green';
    } else if (percentChange > bandwidthPercent && percentChange <= (bandwidthPercent * 1.5)) {
        // 100% to 150% of bandwidth = yellow (above average)
        previousPercentClass = 'yellow';
    } else if (percentChange > (bandwidthPercent * 1.5)) {
        // Above 150% of bandwidth = red (too high)
        previousPercentClass = 'red';
    }
    
    // Color coding for % of raises budget
    let raisesBudgetClass = 'grey';
    if (percentOfRaisesBudget === 0) {
        raisesBudgetClass = 'grey';
    } else if (percentOfRaisesBudget < 0) {
        // Negative = reduction, always red
        raisesBudgetClass = 'red';
    } else if (percentOfRaisesBudget > 0 && percentOfRaisesBudget <= 25) {
        raisesBudgetClass = 'green';
    } else if (percentOfRaisesBudget > 25 && percentOfRaisesBudget <= 50) {
        raisesBudgetClass = 'yellow';
    } else if (percentOfRaisesBudget > 50) {
        raisesBudgetClass = 'red';
    }
    
    // Update percentage indicator
    const percentageIndicator = itemElement.querySelector('.amount-change-indicator');
    if (percentageIndicator) {
        // Generate tooltip for % from previous
        let previousTooltip = '';
        if (previousPercentClass === 'red' && percentChange < 0) {
            previousTooltip = '⚠️ Salary reduction detected';
        } else if (previousPercentClass === 'red') {
            previousTooltip = `⚠️ Raise is too high (>${(bandwidthPercent * 1.5).toFixed(1)}% of bandwidth)`;
        } else if (previousPercentClass === 'yellow') {
            previousTooltip = `⚠️ Raise is above bandwidth target (${bandwidthPercent.toFixed(1)}%-${(bandwidthPercent * 1.5).toFixed(1)}%)`;
        }
        
        // Generate tooltip for % of raises budget
        let budgetTooltip = '';
        if (raisesBudgetClass === 'red' && percentOfRaisesBudget < 0) {
            budgetTooltip = '⚠️ Salary reduction - negative impact on budget';
        } else if (raisesBudgetClass === 'red') {
            budgetTooltip = '⚠️ Raise uses too much of available budget (>50%)';
        } else if (raisesBudgetClass === 'yellow') {
            budgetTooltip = '⚠️ Raise uses significant portion of budget (25-50%)';
        }
        
        // Calculate total allocated raises (sum of all differences - both positive and negative)
        // Exclude items that were newly added in this iteration (no previousAmount)
        // Also exclude items marked as excluded from calculations
        let totalAllocated = 0;
        if (hasIterations) {
            currentCalculation.items.forEach(it => {
                // Skip items that weren't in the previous iteration
                if (!it.previousAmount || it.previousAmount === 0) {
                    return;
                }
                // Skip items excluded from calculations
                if (it.excludeFromCalculations) {
                    return;
                }
                const prevAmt = it.previousAmount;
                const newAmt = it.newAmount !== undefined ? it.newAmount : it.amount;
                const itemDiff = newAmt - prevAmt;
                // Sum ALL differences (raises and reductions)
                totalAllocated += itemDiff;
            });
        }
        const remainingBudget = availableForRaises - totalAllocated;
        const percentUsed = availableForRaises > 0 ? (totalAllocated / availableForRaises * 100) : 0;
        
        // Determine status message for % from previous
        let previousMessage = '';
        let previousMessageClass = 'success';
        if (previousPercentClass === 'red' && percentChange < 0) {
            previousMessage = t('indicators.salaryReduction');
            previousMessageClass = 'warning';
        } else if (previousPercentClass === 'red') {
            previousMessage = t('indicators.raiseTooHigh', { percent: (bandwidthPercent * 1.5).toFixed(1) });
            previousMessageClass = 'warning';
        } else if (previousPercentClass === 'yellow') {
            previousMessage = t('indicators.raiseAboveTarget', { 
                min: bandwidthPercent.toFixed(1), 
                max: (bandwidthPercent * 1.5).toFixed(1) 
            });
            previousMessageClass = 'warning';
        } else if (previousPercentClass === 'green') {
            if (percentChange > 0) {
                previousMessage = t('indicators.raiseWithinTarget');
            } else if (percentChange === 0) {
                previousMessage = t('indicators.noChange');
            } else {
                previousMessage = t('indicators.salaryReduction');
                previousMessageClass = 'warning';
            }
            previousMessageClass = percentChange < 0 ? 'warning' : 'success';
        }
        
        // Determine status message for % of raises budget
        let budgetMessage = '';
        let budgetMessageClass = 'success';
        if (raisesBudgetClass === 'red' && percentOfRaisesBudget < 0) {
            budgetMessage = t('indicators.salaryReductionBudget');
            budgetMessageClass = 'warning';
        } else if (raisesBudgetClass === 'red') {
            budgetMessage = t('indicators.raiseTooMuchBudget');
            budgetMessageClass = 'warning';
        } else if (raisesBudgetClass === 'yellow') {
            budgetMessage = t('indicators.raiseSignificantBudget');
            budgetMessageClass = 'warning';
        } else if (raisesBudgetClass === 'green') {
            budgetMessage = t('indicators.budgetLooksGood');
            budgetMessageClass = 'success';
        } else if (raisesBudgetClass === 'grey') {
            budgetMessage = t('indicators.noBudgetImpact');
            budgetMessageClass = 'success';
        }
        
        // Generate visual percentile bars
        const item = currentCalculation.items.find((it, idx) => {
            const el = document.querySelector(`[data-item-index="${idx}"]`);
            return el === itemElement;
        });
        const currentPercentileBar = item ? generatePercentileBar(item, true) : '<div class="percentile-bar-empty">No data</div>';
        const newPercentileBar = item ? generatePercentileBar(item, false) : '<div class="percentile-bar-empty">No data</div>';
        
        percentageIndicator.innerHTML = `
            <div class="percentile-section">
                <div class="percentile-title">Current Salary Percentile (${item?.title || 'N/A'})</div>
                ${currentPercentileBar}
            </div>
            <div class="percentile-section">
                <div class="percentile-title">New Salary Percentile (${item?.title || 'N/A'})</div>
                ${newPercentileBar}
            </div>
            <div class="percentage-row">
                <span class="percentage-label">% from previous:</span>
                <span class="change-percentage ${changeClass} color-${previousPercentClass}">
                    ${changeSymbol} ${Math.abs(percentChange).toFixed(1)}%
                </span>
                <span class="change-amount">
                    ${diff >= 0 ? '+' : ''}$${diff.toFixed(2)}
                </span>
            </div>
            <div class="info-message ${previousMessageClass}">
                ${previousMessage}
            </div>
            <div class="percentage-row">
                <span class="percentage-label">% of raises budget:</span>
                <span class="budget-percentage ${diff !== 0 ? (diff > 0 ? 'has-raise' : 'has-reduction') : ''} color-${raisesBudgetClass}">
                    ${percentOfRaisesBudget >= 0 ? '' : ''}${percentOfRaisesBudget.toFixed(2)}%
                </span>
                <span class="budget-amount">
                    of $${availableForRaises.toFixed(2)}
                </span>
            </div>
            <div class="info-message ${budgetMessageClass}">
                ${budgetMessage}
            </div>
            ${hasIterations ? `
            <div class="percentage-row total-available">
                <span class="percentage-label">${Math.abs(remainingBudget) > 0.01 ? (remainingBudget > 0 ? 'Total available:' : 'Total overspent:') : 'Budget status:'}</span>
                <span class="total-budget-info">
                    <span style="color: ${getBudgetDistributionColor(percentUsed)}; font-weight: 600;">
                        ${Math.abs(remainingBudget) < 0.01 ? 'On budget' : `$${Math.abs(remainingBudget).toFixed(2)} ${remainingBudget < 0 ? 'over budget' : 'remaining'}`}
                    </span>
                </span>
                <span class="budget-usage" style="color: ${getBudgetDistributionColor(percentUsed)}; font-weight: 600;">
                    ${Math.abs(remainingBudget) < 0.01 
                        ? '100% distributed' 
                        : (remainingBudget > 0 
                            ? `${((1 - remainingBudget / availableForRaises) * 100).toFixed(1)}% distributed` 
                            : `${percentUsed.toFixed(1)}% overspent`)}
                </span>
            </div>
            ` : ''}
        `;
    }
    
    // Update trend graphs
    const performanceTrendContainer = itemElement.querySelector('.performance-chart');
    if (performanceTrendContainer) {
        const performanceHistory = getPerformanceHistory(item.id);
        if (performanceHistory.length > 1) {
            const currentPerformance = item.performance !== undefined ? item.performance : 2.0;
            const newPerformanceTrendHtml = generatePerformanceTrendGraph(performanceHistory, currentPerformance);
            performanceTrendContainer.outerHTML = newPerformanceTrendHtml;
        }
    }
    
    // Update salary trend chart with current newAmount
    const salaryTrendContainer = itemElement.querySelector('.trend-chart-container:not(.performance-chart)');
    if (salaryTrendContainer) {
        const salaryHistory = getItemHistory(item.id);
        if (salaryHistory.length > 1) {
            const newAmount = item.newAmount !== undefined ? item.newAmount : item.amount;
            const newSalaryTrendHtml = generateTrendGraph(salaryHistory, newAmount);
            salaryTrendContainer.outerHTML = newSalaryTrendHtml;
        }
    }
    
    // Update system recommendation field
    const recommendationField = itemElement.querySelector('.recommendation-field');
    if (recommendationField) {
        const recommendation = calculateSystemRecommendation(item, index);
        recommendationField.value = formatCurrency(recommendation);
    }
}

// Calculate system recommendation for a specific employee
function calculateSystemRecommendation(item, itemIndex) {
    const hasIterations = currentCalculation.iterations && currentCalculation.iterations.length > 0;
    if (!hasIterations) {
        return item.amount || 0;
    }
    
    const bandwidthPercent = currentCalculation.bandwidthPercent || 0;
    if (bandwidthPercent === 0 || !item.previousAmount || item.previousAmount === 0) {
        return item.previousAmount || item.amount || 0;
    }
    
    // If employee is excluded from calculations, return their current amount
    if (item.excludeFromCalculations) {
        return item.previousAmount;
    }
    
    // Calculate total current budget and available for raises
    const totalCurrentBudget = currentCalculation.items.reduce((sum, it) => 
        sum + (it.previousAmount || 0), 0);
    const availableForRaises = totalCurrentBudget * (bandwidthPercent / 100);
    
    // Get items that would be balanced (exclude new items, fired employees, and excluded employees)
    const itemsToBalance = currentCalculation.items.filter(it => 
        it.previousAmount && it.previousAmount > 0 && !it.fired && !it.excludeFromCalculations
    );
    
    if (itemsToBalance.length === 0) {
        return item.previousAmount;
    }
    
    // Calculate total performance-weighted salary for ALL eligible employees
    let totalWeightedSalary = 0;
    const allWeights = [];
    
    itemsToBalance.forEach(it => {
        const performance = it.performance !== undefined ? it.performance : 2.0;
        const currentAmount = it.previousAmount || 0;
        const utilization = it.utilization || 0;
        const billableGoal = currentCalculation.billableGoal || 0;
        const expectations = it.expectations !== undefined ? it.expectations : 0;
        
        // Calculate extramile total score
        let extramileScore = 0;
        if (it.attributes && it.attributes.length > 0) {
            extramileScore = it.attributes.reduce((sum, attr) => {
                return sum + (parseInt(attr.value) || 0);
            }, 0);
        }
        
        // Base weight from performance
        let weight = Math.max(0.5, performance);
        
        // Apply utilization multiplier - IMPORTANT METRIC
        // Meets: 1.5x (significantly higher impact, bigger raise)
        // Partially Meets: 1.0x (baseline)
        // Not Meets: 0.5x (significantly lower impact, smaller raise)
        let utilizationMultiplier = 1.0;
        if (utilization >= billableGoal) {
            utilizationMultiplier = 1.5; // Meets - highest priority
        } else if (utilization >= (billableGoal - 10)) {
            utilizationMultiplier = 1.0; // Partially meets - baseline
        } else {
            utilizationMultiplier = 0.5; // Not meets - lowest priority
        }
        weight *= utilizationMultiplier;
        
        // Apply expectations multiplier
        if (expectations === 2) {
            weight *= 1.2; // Meet
        } else if (expectations === 1) {
            weight *= 1.0; // Partially meet
        } else {
            weight *= 0.8; // Not meet
        }
        
        // Apply extramile multiplier
        const extramileMultiplier = 1 + (extramileScore * 0.05);
        weight *= Math.max(0.5, extramileMultiplier);
        
        const weightedSalary = currentAmount * weight;
        allWeights.push({ item: it, weight, weightedSalary });
        totalWeightedSalary += weightedSalary;
    });
    
    // Calculate THIS employee's weight
    const thisEmployee = allWeights.find(w => w.item === item);
    if (!thisEmployee) {
        return item.previousAmount;
    }
    
    // Calculate this person's share of the total raises budget
    const shareOfBudget = (thisEmployee.weightedSalary / totalWeightedSalary) * availableForRaises;
    const recommendedAmount = item.previousAmount + shareOfBudget;
    
    // Calculate percentage of total available budget this person gets
    const percentOfTotalBudget = (shareOfBudget / availableForRaises) * 100;
    
    // Log calculation details for debugging (can be removed in production)
    console.log(`System Recommendation for ${item.name}:`, {
        utilization: item.utilization,
        billableGoal: currentCalculation.billableGoal,
        performance: item.performance,
        expectations: item.expectations,
        finalWeight: thisEmployee.weight.toFixed(2),
        weightedSalary: thisEmployee.weightedSalary.toFixed(2),
        totalWeightedSalary: totalWeightedSalary.toFixed(2),
        percentOfTotalBudget: percentOfTotalBudget.toFixed(2) + '%',
        shareOfBudget: shareOfBudget.toFixed(2),
        availableForRaises: availableForRaises.toFixed(2),
        currentAmount: item.previousAmount.toFixed(2),
        recommendation: recommendedAmount.toFixed(2),
        raise: shareOfBudget.toFixed(2)
    });
    
    // Return recommended new amount (current + their share)
    return recommendedAmount;
}

// Auto balance all salaries to optimal green range
function autoBalance() {
    const hasIterations = currentCalculation.iterations && currentCalculation.iterations.length > 0;
    if (!hasIterations) {
        alert('Auto Balance is only available after the first iteration.');
        return;
    }
    
    const bandwidthPercent = currentCalculation.bandwidthPercent || 0;
    if (bandwidthPercent === 0) {
        alert('Please set the "Available Budget for Raises (%)" first.');
        return;
    }
    
    // Calculate total current budget and available for raises
    const totalCurrentBudget = currentCalculation.items.reduce((sum, it) => 
        sum + (it.previousAmount || 0), 0);
    const availableForRaises = totalCurrentBudget * (bandwidthPercent / 100);
    
    // Get items that need balancing (exclude new items, fired employees, and excluded employees)
    const itemsToBalance = currentCalculation.items.filter(item => 
        item.previousAmount && item.previousAmount > 0 && !item.fired && !item.excludeFromCalculations
    );
    
    if (itemsToBalance.length === 0) {
        alert('No items to balance.');
        return;
    }
    
    // Calculate performance-weighted distribution
    // Higher performance = larger share of the total budget
    // Use performance score as weight (0-4 scale)
    // Also factor in Personal Time Utilization: Meets > Partially Meets > Not Meets
    
    // Step 1: Calculate total performance-weighted salary
    let totalWeightedSalary = 0;
    itemsToBalance.forEach(item => {
        const performance = item.performance !== undefined ? item.performance : 2.0;
        const currentAmount = item.previousAmount || 0;
        const utilization = item.utilization || 0;
        const billableGoal = currentCalculation.billableGoal || 0;
        const expectations = item.expectations !== undefined ? item.expectations : 0;
        
        // Calculate extramile total score
        let extramileScore = 0;
        if (item.attributes && item.attributes.length > 0) {
            extramileScore = item.attributes.reduce((sum, attr) => {
                return sum + (parseInt(attr.value) || 0);
            }, 0);
        }
        
        // Base weight from performance
        // Use max(0.5, performance) to ensure everyone with performance 0 still gets minimum consideration
        let weight = Math.max(0.5, performance);
        
        // Apply utilization multiplier - IMPORTANT METRIC
        // Meets: 1.5x (significantly higher impact, bigger raise)
        // Partially Meets: 1.0x (baseline)
        // Not Meets: 0.5x (significantly lower impact, smaller raise)
        if (utilization >= billableGoal) {
            weight *= 1.5; // Meets - highest priority
        } else if (utilization >= (billableGoal - 10)) {
            weight *= 1.0; // Partially meets - baseline
        } else {
            weight *= 0.5; // Not meets - lowest priority
        }
        
        // Apply expectations multiplier
        // Meet (2): 1.2x (positive impact, bigger raise)
        // Partially Meet (1): 1.0x (no impact)
        // Not Meet (0): 0.8x (negative impact, smaller raise)
        if (expectations === 2) {
            weight *= 1.2; // Meet - positive impact
        } else if (expectations === 1) {
            weight *= 1.0; // Partially meet - no impact
        } else {
            weight *= 0.8; // Not meet - negative impact
        }
        
        // Apply extramile multiplier
        // Each extramile point adds/subtracts 5% from the weight
        // Range: -5 to +5 = -25% to +25% impact
        // Positive scores: bigger raises
        // Negative scores: smaller raises
        const extramileMultiplier = 1 + (extramileScore * 0.05);
        weight *= Math.max(0.5, extramileMultiplier); // Minimum 0.5x to avoid negative weights
        
        totalWeightedSalary += currentAmount * weight;
    });
    
    // Step 2: Distribute the entire available budget proportionally
    let totalAllocated = 0;
    const distributions = [];
    
    itemsToBalance.forEach((item, idx) => {
        const performance = item.performance !== undefined ? item.performance : 2.0;
        const currentAmount = item.previousAmount || 0;
        const utilization = item.utilization || 0;
        const billableGoal = currentCalculation.billableGoal || 0;
        const expectations = item.expectations !== undefined ? item.expectations : 0;
        
        // Calculate extramile total score (same as Step 1)
        let extramileScore = 0;
        if (item.attributes && item.attributes.length > 0) {
            extramileScore = item.attributes.reduce((sum, attr) => {
                return sum + (parseInt(attr.value) || 0);
            }, 0);
        }
        
        // Calculate weight with performance and utilization
        let weight = Math.max(0.5, performance);
        
        // Apply utilization multiplier - IMPORTANT METRIC (same logic as Step 1)
        if (utilization >= billableGoal) {
            weight *= 1.5; // Meets
        } else if (utilization >= (billableGoal - 10)) {
            weight *= 1.0; // Partially meets
        } else {
            weight *= 0.5; // Not meets
        }
        
        // Apply expectations multiplier (same logic as Step 1)
        if (expectations === 2) {
            weight *= 1.2; // Meet - positive impact
        } else if (expectations === 1) {
            weight *= 1.0; // Partially meet - no impact
        } else {
            weight *= 0.8; // Not meet - negative impact
        }
        
        // Apply extramile multiplier (same logic as Step 1)
        const extramileMultiplier = 1 + (extramileScore * 0.05);
        weight *= Math.max(0.5, extramileMultiplier);
        
        const weightedSalary = currentAmount * weight;
        
        // Calculate this person's share of the total raises budget
        // Higher performance + better utilization = larger share
        const shareOfBudget = (weightedSalary / totalWeightedSalary) * availableForRaises;
        
        distributions.push({
            item: item,
            currentAmount: currentAmount,
            raiseAmount: shareOfBudget,
            performance: performance,
            utilization: utilization
        });
        
        totalAllocated += shareOfBudget;
    });
    
    // Step 3: Adjust for any rounding errors to ensure we use exactly the available budget
    const adjustmentFactor = availableForRaises / totalAllocated;
    
    // Step 4: Apply the raises
    distributions.forEach(dist => {
        const adjustedRaise = dist.raiseAmount * adjustmentFactor;
        const newAmount = dist.currentAmount + adjustedRaise;
        
        // Find the actual index in the main items array
        const actualIndex = currentCalculation.items.findIndex(it => it === dist.item);
        if (actualIndex !== -1) {
            currentCalculation.items[actualIndex].newAmount = newAmount;
            currentCalculation.items[actualIndex].amount = newAmount;
        }
    });
    
    // Re-render all items to show updated values
    renderItems();
    updateSummary();
    updateAllItemsVisuals();
    triggerAutoSave();
    
    // Show success message with details
    const avgRaisePercent = (availableForRaises / totalCurrentBudget) * 100;
    showNotification(`✓ Auto-balanced! Distributed $${availableForRaises.toFixed(2)} based on performance (avg ${avgRaisePercent.toFixed(1)}% raise)`, 'success');
}

// Show notification message
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : '#ef4444'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        font-weight: 600;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Update global bandwidth percentage
function updateBandwidthPercent() {
    const bandwidthPercent = parseFloat(document.getElementById('bandwidthPercent').value) || 0;
    const clampedBandwidth = Math.max(0, Math.min(100, bandwidthPercent));
    
    currentCalculation.bandwidthPercent = clampedBandwidth;
    
    // Recalculate total budget
    calculateTotalBudgetFromBandwidth();
    updateSummary();
    
    // Update all item percentages since raises budget changed
    updateAllItemsVisuals();
    
    // Update bandwidth history chart
    updateBandwidthHistoryChart();
    
    triggerAutoSave();
}

// Generate bandwidth history chart
function updateBandwidthHistoryChart() {
    const chartContainer = document.getElementById('bandwidthHistoryChart');
    if (!chartContainer) return;
    
    const iterations = currentCalculation.iterations || [];
    if (iterations.length === 0) {
        chartContainer.style.display = 'none';
        return;
    }
    
    // Build history: all iterations + current
    const history = [
        ...iterations.map((iter, idx) => ({
            version: iter.name || `v${iter.versionNumber}`,
            bandwidth: iter.bandwidthPercent || 0,
            date: new Date(iter.iterationDate).toLocaleDateString()
        })),
        {
            version: currentCalculation.name || `v${iterations.length + 1}`,
            bandwidth: currentCalculation.bandwidthPercent || 0,
            date: 'Now',
            isCurrent: true
        }
    ];
    
    if (history.length < 2) {
        chartContainer.style.display = 'none';
        return;
    }
    
    // Find max for scaling
    const maxBandwidth = Math.max(...history.map(h => h.bandwidth), 10);
    
    // Generate SVG chart
    const width = 600;
    const height = 120;
    const padding = { top: 20, right: 20, bottom: 30, left: 40 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;
    
    const xStep = chartWidth / (history.length - 1);
    
    // Create path points
    const points = history.map((point, index) => {
        const x = padding.left + (index * xStep);
        const y = padding.top + chartHeight - (point.bandwidth / maxBandwidth * chartHeight);
        return { x, y, ...point };
    });
    
    // Generate path
    const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
    
    chartContainer.innerHTML = `
        <div class="bandwidth-history-header">
            <h4>Available Budget for Raises (%) - History</h4>
        </div>
        <svg viewBox="0 0 ${width} ${height}" style="width: 100%; height: auto;">
            <!-- Grid lines -->
            ${[0, 25, 50, 75, 100].map(percent => {
                if (percent > maxBandwidth) return '';
                const y = padding.top + chartHeight - (percent / maxBandwidth * chartHeight);
                return `
                    <line x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}" 
                          stroke="#e5e7eb" stroke-width="1" stroke-dasharray="3,3"/>
                    <text x="${padding.left - 5}" y="${y + 3}" text-anchor="end" 
                          font-size="10" fill="#999">${percent}%</text>
                `;
            }).join('')}
            
            <!-- Line path -->
            <path d="${pathD}" fill="none" stroke="#667eea" stroke-width="2.5"/>
            
            <!-- Data points -->
            ${points.map(p => `
                <circle cx="${p.x}" cy="${p.y}" r="4" fill="#667eea"/>
                <circle cx="${p.x}" cy="${p.y}" r="6" fill="none" stroke="#667eea" stroke-width="1.5" opacity="0.3"/>
            `).join('')}
            
            <!-- Labels -->
            ${points.map(p => `
                <text x="${p.x}" y="${height - 5}" text-anchor="middle" 
                      font-size="10" fill="#666">${p.version}</text>
                <text x="${p.x}" y="${p.y - 10}" text-anchor="middle" 
                      font-size="11" font-weight="600" fill="#667eea">${p.bandwidth.toFixed(1)}%</text>
            `).join('')}
        </svg>
    `;
    
    chartContainer.style.display = 'block';
}

// Update Billable Goal History Chart
function updateBillableGoalHistoryChart() {
    const chartContainer = document.getElementById('billableGoalHistoryChart');
    if (!chartContainer) return;
    
    const iterations = currentCalculation.iterations || [];
    if (iterations.length === 0) {
        chartContainer.style.display = 'none';
        return;
    }
    
    // Build history: all iterations + current
    const history = [
        ...iterations.map((iter, idx) => ({
            version: iter.name || `v${iter.versionNumber}`,
            billableGoal: iter.billableGoal || 0,
            date: new Date(iter.iterationDate).toLocaleDateString()
        })),
        {
            version: currentCalculation.name || `v${iterations.length + 1}`,
            billableGoal: currentCalculation.billableGoal || 0,
            date: 'Now',
            isCurrent: true
        }
    ];
    
    if (history.length < 2) {
        chartContainer.style.display = 'none';
        return;
    }
    
    // Find max for scaling
    const maxGoal = Math.max(...history.map(h => h.billableGoal), 10);
    
    // Generate SVG chart
    const width = 600;
    const height = 120;
    const padding = { top: 20, right: 20, bottom: 30, left: 40 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;
    
    const xStep = chartWidth / (history.length - 1);
    
    // Create path points
    const points = history.map((point, index) => {
        const x = padding.left + (index * xStep);
        const y = padding.top + chartHeight - (point.billableGoal / maxGoal * chartHeight);
        return { x, y, ...point };
    });
    
    // Generate path
    const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
    
    chartContainer.innerHTML = `
        <div class="billable-goal-history-header">
            <h4>Billable Goal (%) - History</h4>
        </div>
        <svg viewBox="0 0 ${width} ${height}" style="width: 100%; height: auto;">
            <!-- Grid lines -->
            ${[0, 25, 50, 75, 100].map(percent => {
                if (percent > maxGoal) return '';
                const y = padding.top + chartHeight - (percent / maxGoal * chartHeight);
                return `
                    <line x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}" 
                          stroke="#e5e7eb" stroke-width="1" stroke-dasharray="3,3"/>
                    <text x="${padding.left - 5}" y="${y + 3}" text-anchor="end" 
                          font-size="10" fill="#999">${percent}%</text>
                `;
            }).join('')}
            
            <!-- Line path -->
            <path d="${pathD}" fill="none" stroke="#3b82f6" stroke-width="2.5"/>
            
            <!-- Data points -->
            ${points.map(p => `
                <circle cx="${p.x}" cy="${p.y}" r="4" fill="#3b82f6"/>
                <circle cx="${p.x}" cy="${p.y}" r="6" fill="none" stroke="#3b82f6" stroke-width="1.5" opacity="0.3"/>
            `).join('')}
            
            <!-- Labels -->
            ${points.map(p => `
                <text x="${p.x}" y="${height - 5}" text-anchor="middle" 
                      font-size="10" fill="#666">${p.version}</text>
                <text x="${p.x}" y="${p.y - 10}" text-anchor="middle" 
                      font-size="11" font-weight="600" fill="#3b82f6">${p.billableGoal.toFixed(0)}%</text>
            `).join('')}
        </svg>
    `;
    
    chartContainer.style.display = 'block';
}

// Calculate total budget based on current amounts + global bandwidth
function calculateTotalBudgetFromBandwidth() {
    const hasIterations = currentCalculation.iterations && currentCalculation.iterations.length > 0;
    
    if (!hasIterations) {
        // First iteration - use manual total budget
        return;
    }
    
    // Calculate current budget (sum of all previous amounts)
    let currentBudget = 0;
    currentCalculation.items.forEach(item => {
        currentBudget += item.previousAmount || 0;
    });
    
    // Get bandwidth percentage
    const bandwidthPercent = currentCalculation.bandwidthPercent || 0;
    const availableForRaises = currentBudget * (bandwidthPercent / 100);
    const totalBudget = currentBudget + availableForRaises;
    
    // Update displays
    document.getElementById('currentBudgetDisplay').textContent = `$${formatCurrency(currentBudget)}`;
    document.getElementById('availableBudgetDisplay').textContent = `$${formatCurrency(availableForRaises)}`;
    document.getElementById('calculatedTotalBudget').textContent = `$${formatCurrency(totalBudget)}`;
    
    // Update total budget
    currentCalculation.totalBudget = totalBudget;
    document.getElementById('totalBudget').value = formatCurrency(totalBudget);
}

// Trigger avatar file input
function triggerAvatarUpload(index) {
    document.getElementById(`avatar-${index}`).click();
}

// Handle avatar upload
function handleAvatarUpload(index, event) {
    const file = event.target.files[0];
    if (!file) return;
    
    // Check file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
        Modal.error('Image size must be less than 2MB', 'File Too Large');
        return;
    }
    
    // Check file type
    if (!file.type.startsWith('image/')) {
        Modal.error('Please select a valid image file', 'Invalid File Type');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = async function(e) {
        console.log('Avatar loaded, size:', e.target.result.length);
        
        // Set avatar on current calculation items
        currentCalculation.items[index].avatar = e.target.result;
        
        console.log('Avatar set on item:', index, 'Avatar exists:', !!currentCalculation.items[index].avatar);
        
        // Save immediately (don't wait for debounce)
        try {
            console.log('Saving avatar to server...');
            const result = await dataManager.updateCalculation(calculationId, currentCalculation);
            console.log('Avatar saved successfully:', result);
            showSaveIndicator('saved');
            // Re-render to show the avatar
            renderItems();
        } catch (error) {
            console.error('Failed to save avatar:', error);
            showSaveIndicator('error');
        }
    };
    reader.readAsDataURL(file);
}

// Remove avatar
function removeAvatar(index, event) {
    event.stopPropagation();
    currentCalculation.items[index].avatar = null;
    renderItems();
    triggerAutoSave();
}

// Remove item
async function removeItem(index) {
    const item = currentCalculation.items[index];
    const itemName = item.name || 'this employee';
    
    // Show confirmation dialog
    const confirmed = await Modal.confirm(
        `This employee will:\n• Remain in current and previous iterations (read-only)\n• Not appear in new iterations\n• Cannot be undone`,
        `Fire ${itemName}?`,
        { 
            confirmText: '🔥 Fire Employee', 
            cancelText: 'Cancel',
            danger: true 
        }
    );
    
    if (!confirmed) return;
    
    // Mark the item as fired instead of deleting it
    currentCalculation.items[index].fired = true;
    currentCalculation.items[index].firedInIteration = currentCalculation.iterations.length;
    
    renderItems();
    updateSummary();
    triggerAutoSave();
}

// Add attribute to item
function addAttribute(itemIndex) {
    const item = currentCalculation.items[itemIndex];
    if (isReadOnly || item.fired) return;
    
    if (!item.attributes) {
        item.attributes = [];
    }
    
    const attrIndex = item.attributes.length;
    item.attributes.push({
        name: '',
        value: 0
    });
    
    // Find the attributes list container for this item using data-item-index
    const itemElement = document.querySelector(`.budget-item[data-item-index="${itemIndex}"]`);
    if (!itemElement) {
        renderItems();
        triggerAutoSave();
        return;
    }
    
    const attributesList = itemElement.querySelector('.attributes-list');
    if (!attributesList) {
        renderItems();
        triggerAutoSave();
        return;
    }
    
    // Remove "no attributes" message if it exists
    const noAttributesMsg = attributesList.querySelector('.no-attributes');
    if (noAttributesMsg) {
        noAttributesMsg.remove();
    }
    
    // Create new attribute HTML
    const newAttributeHtml = `
        <div class="attribute-item" data-attribute-index="${attrIndex}" style="opacity: 0; transform: translateY(-10px);">
            <div class="attribute-description">
                <textarea 
                   class="attribute-name-input"
                   placeholder="${t('placeholders.attributeName')}" 
                   data-item-index="${itemIndex}"
                   data-attr-index="${attrIndex}"></textarea>
            </div>
            <div class="attribute-value-slider">
                <div class="attribute-value-display">
                    <span class="attribute-value-number neutral">0</span>
                </div>
                <input type="range" 
                       class="extramile-slider"
                       min="-5" 
                       max="5" 
                       step="1" 
                       value="0" 
                       data-item-index="${itemIndex}"
                       data-attr-index="${attrIndex}">
                <div class="slider-labels">
                    <span class="label-negative">-5</span>
                    <span class="label-neutral">0</span>
                    <span class="label-positive">+5</span>
                </div>
            </div>
            <button class="remove-attribute-btn" 
                    data-item-index="${itemIndex}" 
                    data-attr-index="${attrIndex}">×</button>
        </div>
    `;
    
    // Add the new attribute to the list
    attributesList.insertAdjacentHTML('beforeend', newAttributeHtml);
    
    // Animate in
    const newAttributeElement = attributesList.lastElementChild;
    setTimeout(() => {
        newAttributeElement.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        newAttributeElement.style.opacity = '1';
        newAttributeElement.style.transform = 'translateY(0)';
    }, 10);
    
    // Focus on the textarea
    setTimeout(() => {
        const textarea = newAttributeElement.querySelector('textarea');
        if (textarea) textarea.focus();
    }, 350);
    
    triggerAutoSave();
}

// Update attribute name
function updateAttributeName(itemIndex, attrIndex, name) {
    const item = currentCalculation.items[itemIndex];
    if (isReadOnly || item.fired) return;
    
    item.attributes[attrIndex].name = name;
    triggerAutoSave();
}

// Update attribute value
function updateAttributeValue(itemIndex, attrIndex, value) {
    const item = currentCalculation.items[itemIndex];
    if (isReadOnly || item.fired) return;
    
    const numValue = parseInt(value) || 0;
    item.attributes[attrIndex].value = numValue;
    
    // Update the display number immediately using data attributes
    const itemElement = document.querySelector(`.budget-item[data-item-index="${itemIndex}"]`);
    if (itemElement) {
        const attributeItem = itemElement.querySelector(`.attribute-item[data-attribute-index="${attrIndex}"]`);
        if (attributeItem) {
            const valueNumber = attributeItem.querySelector('.attribute-value-number');
            if (valueNumber) {
                valueNumber.textContent = (numValue > 0 ? '+' : '') + numValue;
                valueNumber.className = 'attribute-value-number ' + 
                    (numValue > 0 ? 'positive' : numValue < 0 ? 'negative' : 'neutral');
            }
        }
    }
    
    // Update ALL recommendations (this employee's extramiles affect others' budget shares)
    updateAllItemsVisuals();
    
    triggerAutoSave();
}

// Remove attribute
function removeAttribute(itemIndex, attrIndex) {
    console.log('=== removeAttribute START ===');
    console.log('removeAttribute called with:', { itemIndex, attrIndex });
    console.log('currentCalculation.items:', currentCalculation.items);
    
    const item = currentCalculation.items[itemIndex];
    console.log('item found:', item);
    console.log('item.attributes:', item?.attributes);
    
    if (!item || !item.attributes || !item.attributes[attrIndex]) {
        console.log('Early return - item or attribute not found', {
            hasItem: !!item,
            hasAttributes: !!item?.attributes,
            attributeExists: !!item?.attributes?.[attrIndex]
        });
        return;
    }
    
    console.log('Attempting to remove attribute:', item.attributes[attrIndex]);
    
    // Find the attribute element using data-item-index and data-attribute-index
    const itemElement = document.querySelector(`.budget-item[data-item-index="${itemIndex}"]`);
    console.log('itemElement found:', itemElement);
    console.log('Looking for selector:', `.budget-item[data-item-index="${itemIndex}"]`);
    
    if (!itemElement) {
        console.log('No itemElement, calling renderItems');
        item.attributes.splice(attrIndex, 1);
        renderItems();
        triggerAutoSave();
        return;
    }
    
    const allAttributeItems = itemElement.querySelectorAll('.attribute-item');
    console.log('All attribute items in budget-item:', allAttributeItems);
    console.log('Number of attribute items found:', allAttributeItems.length);
    allAttributeItems.forEach((el, idx) => {
        console.log(`  - Attribute item ${idx}:`, el, 'data-attribute-index:', el.getAttribute('data-attribute-index'));
    });
    
    const attributeElement = itemElement.querySelector(`.attribute-item[data-attribute-index="${attrIndex}"]`);
    console.log('attributeElement found:', attributeElement);
    console.log('Looking for selector:', `.attribute-item[data-attribute-index="${attrIndex}"]`);
    
    if (!attributeElement) {
        console.log('No attributeElement, calling renderItems');
        item.attributes.splice(attrIndex, 1);
        renderItems();
        triggerAutoSave();
        return;
    }
    
    console.log('Starting animation...');
    // Animate out
    attributeElement.style.transition = 'opacity 0.3s ease, transform 0.3s ease, max-height 0.3s ease';
    attributeElement.style.opacity = '0';
    attributeElement.style.transform = 'translateX(-20px)';
    attributeElement.style.maxHeight = attributeElement.offsetHeight + 'px';
    
    // Start collapsing
    setTimeout(() => {
        attributeElement.style.maxHeight = '0';
        attributeElement.style.marginBottom = '0';
        attributeElement.style.overflow = 'hidden';
    }, 10);
    
    // Remove from data and DOM after animation
    setTimeout(() => {
        console.log('Removing from data model...');
        // Remove from DOM first
        attributeElement.remove();
        
        // Remove from data model
        currentCalculation.items[itemIndex].attributes.splice(attrIndex, 1);
        
        // Update data-attribute-index on remaining attribute items to keep them in sync
        const attributesList = itemElement.querySelector('.attributes-list');
        const remainingAttributeItems = itemElement.querySelectorAll('.attribute-item');
        remainingAttributeItems.forEach((el, newIndex) => {
            el.setAttribute('data-attribute-index', newIndex);
            
            // Update textarea data attributes
            const textarea = el.querySelector('.attribute-name-input');
            if (textarea) {
                textarea.setAttribute('data-attr-index', newIndex);
            }
            
            // Update slider data attributes
            const slider = el.querySelector('.extramile-slider');
            if (slider) {
                slider.setAttribute('data-attr-index', newIndex);
            }
            
            // Update button data attributes
            const removeBtn = el.querySelector('.remove-attribute-btn');
            if (removeBtn) {
                removeBtn.setAttribute('data-attr-index', newIndex);
            }
        });
        
        // Check if we need to show "no attributes" message
        if (currentCalculation.items[itemIndex].attributes.length === 0 && attributesList) {
            console.log('No attributes left, showing message');
            attributesList.innerHTML = `<div class="no-attributes">${t('messages.noAttributes')}</div>`;
        }
        
        triggerAutoSave();
        console.log('removeAttribute complete');
    }, 320);
}

// Update summary
function updateSummary() {
    const displayData = getVersionData(currentVersionIndex);
    
    // For iterations (dual amount mode)
    if (!isReadOnly && currentCalculation.iterations.length > 0) {
        // Calculate Old Total Budget (sum of all current/previous amounts, INCLUDING excluded employees)
        const oldTotalBudget = displayData.items.reduce((sum, item) => {
            // Skip items that weren't in the previous iteration
            if (!item.previousAmount || item.previousAmount === 0) {
                return sum;
            }
            // Include all employees, even excluded ones, in the total budget
            return sum + (parseFloat(item.previousAmount) || 0);
        }, 0);
        
        // Calculate New Total Budget (Old + bandwidth%)
        const bandwidthPercent = currentCalculation.bandwidthPercent || 0;
        const newTotalBudget = oldTotalBudget + (oldTotalBudget * (bandwidthPercent / 100));
        
        // Calculate Available for Distribution (bandwidth amount)
        const availableForDistribution = oldTotalBudget * (bandwidthPercent / 100);
        
        // Calculate what's been allocated (sum of differences: raises and reductions, EXCLUDING excluded employees)
        let totalAllocated = 0;
        displayData.items.forEach(item => {
            // Skip items that weren't in the previous iteration
            if (!item.previousAmount || item.previousAmount === 0) {
                return;
            }
            // Skip items excluded from calculations
            if (item.excludeFromCalculations) {
                return;
            }
            const prevAmt = parseFloat(item.previousAmount) || 0;
            const newAmt = parseFloat(item.newAmount !== undefined ? item.newAmount : item.amount) || 0;
            const diff = newAmt - prevAmt;
            totalAllocated += diff; // Positive for raises, negative for reductions
        });
        
        // Calculate actual distributed amount (what employees will receive)
        const distributed = displayData.items.reduce((sum, item) => {
            // Skip items that weren't in the previous iteration
            if (!item.previousAmount || item.previousAmount === 0) {
                return sum;
            }
            // Skip items excluded from calculations
            if (item.excludeFromCalculations) {
                return sum;
            }
            const newAmt = parseFloat(item.newAmount !== undefined ? item.newAmount : item.amount) || 0;
            return sum + newAmt;
        }, 0);
        
        // Remaining = new total - distributed
        const remaining = newTotalBudget - distributed;
        
        // Also show how much of the bandwidth has been used
        const bandwidthUsed = totalAllocated;
        const bandwidthRemaining = availableForDistribution - totalAllocated;
        
        // Format remaining with +/- sign
        const remainingFormatted = remaining >= 0 ? `+$${remaining.toFixed(2)}` : `-$${Math.abs(remaining).toFixed(2)}`;
        const bandwidthRemainingFormatted = bandwidthRemaining >= 0 ? `+$${bandwidthRemaining.toFixed(2)}` : `-$${Math.abs(bandwidthRemaining).toFixed(2)}`;
        const bandwidthUsedFormatted = bandwidthUsed >= 0 ? `$${bandwidthUsed.toFixed(2)}` : `-$${Math.abs(bandwidthUsed).toFixed(2)}`;
        
        document.getElementById('summaryTotal').textContent = `Old: $${oldTotalBudget.toFixed(2)} → New: $${newTotalBudget.toFixed(2)}`;
        document.getElementById('summaryDistributed').textContent = `$${distributed.toFixed(2)} (Bandwidth used: ${bandwidthUsedFormatted} of $${availableForDistribution.toFixed(2)})`;
        document.getElementById('summaryRemaining').textContent = `${remainingFormatted} (Bandwidth left: ${bandwidthRemainingFormatted})`;
        
        // Change color if over budget
        const remainingElement = document.getElementById('summaryRemaining');
        if (Math.abs(remaining) < 0.01) {
            remainingElement.style.color = '#10b981'; // Green for balanced
        } else if (remaining < 0) {
            remainingElement.style.color = '#ef4444'; // Red for over budget
        } else {
            remainingElement.style.color = '#10b981'; // Green for leftover (positive is good!)
        }
    } else {
        // For first iteration (single amount mode)
        const totalBudget = parseCurrency(document.getElementById('totalBudget').value) || 0;
        const totalDistributed = displayData.items.reduce((sum, item) => 
            sum + (parseFloat(item.amount) || 0), 0);
        const remaining = totalBudget - totalDistributed;

        document.getElementById('summaryTotal').textContent = `$${totalBudget.toFixed(2)}`;
        document.getElementById('summaryDistributed').textContent = `$${totalDistributed.toFixed(2)}`;
        document.getElementById('summaryRemaining').textContent = `$${remaining.toFixed(2)}`;
        
        // Change color if over budget
        const remainingElement = document.getElementById('summaryRemaining');
        if (remaining < 0) {
            remainingElement.style.color = '#ef4444';
        } else {
            remainingElement.style.color = '#667eea';
        }
    }

    // Calculate and show raises budget summary if there are iterations
    const raisesBudgetSummary = document.getElementById('raisesBudgetSummary');
    if (!isReadOnly && currentCalculation.iterations && currentCalculation.iterations.length > 0) {
        // Calculate total current budget and available for raises
        const totalCurrentBudget = currentCalculation.items.reduce((sum, it) => 
            sum + (it.previousAmount || 0), 0);
        const bandwidthPercent = currentCalculation.bandwidthPercent || 0;
        const availableForRaises = totalCurrentBudget * (bandwidthPercent / 100);
        
        // Calculate total allocated raises (sum of differences: raises and reductions)
        // Exclude items that were newly added in this iteration (no previousAmount)
        // Also exclude items marked as excluded from calculations
        let totalAllocated = 0;
        currentCalculation.items.forEach(it => {
            // Skip items that weren't in the previous iteration
            if (!it.previousAmount || it.previousAmount === 0) {
                return;
            }
            // Skip items excluded from calculations
            if (it.excludeFromCalculations) {
                return;
            }
            const prevAmt = it.previousAmount;
            const newAmt = it.newAmount !== undefined ? it.newAmount : it.amount;
            const itemDiff = newAmt - prevAmt;
            // Sum ALL differences (both positive raises and negative reductions)
            totalAllocated += itemDiff;
        });
        
        const remainingRaises = availableForRaises - totalAllocated;
        const percentUsed = availableForRaises > 0 ? (totalAllocated / availableForRaises * 100) : 0;
        const distributionColor = getBudgetDistributionColor(percentUsed);
        
        // Update display - use tolerance for floating point comparison
        if (Math.abs(remainingRaises) < 0.01) {
            // Exactly on budget (within 1 cent)
            raisesBudgetSummary.innerHTML = `
                <span>${t('summary.raisesBudgetAvailable')}:</span>
                <span style="color: ${distributionColor}; font-weight: 600;">
                    On budget (100% distributed)
                </span>
            `;
        } else if (remainingRaises > 0) {
            const percentDistributed = availableForRaises > 0 ? ((totalAllocated / availableForRaises) * 100) : 0;
            raisesBudgetSummary.innerHTML = `
                <span>${t('summary.raisesBudgetAvailable')}:</span>
                <span style="color: ${distributionColor}; font-weight: 600;">
                    $${remainingRaises.toFixed(2)} ${t('summary.remaining')} (${percentDistributed.toFixed(1)}% distributed)
                </span>
            `;
        } else {
            raisesBudgetSummary.innerHTML = `
                <span>${t('summary.raisesBudgetOverspent')}:</span>
                <span style="color: #dc2626; font-weight: 600;">
                    $${Math.abs(remainingRaises).toFixed(2)} ${t('summary.overBudget')} (${percentUsed.toFixed(1)}% ${t('summary.overspent')})
                </span>
            `;
        }
        raisesBudgetSummary.style.display = 'flex';
    } else {
        raisesBudgetSummary.style.display = 'none';
    }

    // Show comparison if viewing current version and has iterations
    if (!isReadOnly && currentCalculation.iterations.length > 0) {
        showIterationComparison();
    }
}

// Show iteration comparison
function showIterationComparison() {
    const comparison = document.getElementById('iterationComparison');
    const prevIteration = currentCalculation.iterations[currentCalculation.iterations.length - 1];
    
    // Use newAmount if available, otherwise amount
    const currentTotal = currentCalculation.items.reduce((sum, item) => 
        sum + (parseFloat(item.newAmount !== undefined ? item.newAmount : item.amount) || 0), 0);
    const prevTotal = prevIteration.items.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);
    const diff = currentTotal - prevTotal;
    
    const diffClass = diff > 0 ? 'value-increase' : diff < 0 ? 'value-decrease' : 'value-unchanged';
    
    comparison.innerHTML = `
        <div class="comparison-row">
            <span class="label">${t('summary.previousVersionTotal')}:</span>
            <span class="value">$${prevTotal.toFixed(2)}</span>
        </div>
        <div class="comparison-row">
            <span class="label">${t('summary.change')}:</span>
            <span class="value ${diffClass}">${diff >= 0 ? '↑' : '↓'} $${Math.abs(diff).toFixed(2)}</span>
        </div>
    `;
    comparison.style.display = 'block';
}

// Create new iteration
async function createIteration() {
    console.log('=== CREATE ITERATION CALLED ===');
    console.log('Current iterations count:', currentCalculation.iterations ? currentCalculation.iterations.length : 0);
    console.log('About to create iteration:', (currentCalculation.iterations?.length || 0) + 1);
    
    try {
        const confirmed = await Modal.confirm(
            'This will freeze the current version and create a new iteration. You can always view previous versions. Continue?',
            'Create New Iteration',
            { confirmText: 'Create Iteration', cancelText: 'Cancel' }
        );

        console.log('Modal confirmed:', confirmed);
        
        if (!confirmed) {
            console.log('User cancelled iteration creation');
            return;
        }

    // Force save current state before creating iteration to ensure newAmount values are saved
    console.log('Force saving before creating iteration...');
    console.log('Items BEFORE force save:', JSON.stringify(currentCalculation.items.map(i => ({
        name: i.name,
        previousAmount: i.previousAmount,
        amount: i.amount,
        newAmount: i.newAmount
    })), null, 2));
    
    // Force save by directly calling updateCalculation
    try {
        await dataManager.updateCalculation(calculationId, currentCalculation);
        console.log('Force save completed');
    } catch (error) {
        console.error('Force save failed:', error);
        await Modal.error('Failed to save current state. Please try again.', 'Save Error');
        return;
    }
    
    console.log('Items AFTER force save:', JSON.stringify(currentCalculation.items.map(i => ({
        name: i.name,
        previousAmount: i.previousAmount,
        amount: i.amount,
        newAmount: i.newAmount
    })), null, 2));

    // Save current state to iterations
    const snapshot = {
        name: currentCalculation.name,
        totalBudget: currentCalculation.totalBudget,
        items: JSON.parse(JSON.stringify(currentCalculation.items)), // Deep clone
        iterationDate: new Date().toISOString(),
        versionNumber: currentCalculation.iterations.length + 1,
        bandwidthPercent: currentCalculation.bandwidthPercent || 0,
        billableGoal: currentCalculation.billableGoal || 0
    };
    
    console.log('Creating iteration snapshot, items with avatars:', 
        snapshot.items.map(i => ({ name: i.name, hasAvatar: !!i.avatar })));

    console.log('BEFORE push - iterations.length:', currentCalculation.iterations.length);
    currentCalculation.iterations.push(snapshot);
    console.log('AFTER push - iterations.length:', currentCalculation.iterations.length);
    console.log('Snapshot versionNumber:', snapshot.versionNumber);
    
    currentCalculation.updatedAt = new Date().toISOString();

    // Filter out fired employees from the new iteration
    currentCalculation.items = currentCalculation.items.filter(item => !item.fired);

    // Initialize items for new iteration: set previousAmount and clear extramiles
    currentCalculation.items.forEach(item => {
        // Use newAmount if it exists, otherwise fallback to amount
        const currentNewAmount = item.newAmount !== undefined && item.newAmount !== null 
            ? item.newAmount 
            : item.amount;
        
        console.log(`Setting up item ${item.name} for new iteration:`, {
            oldPreviousAmount: item.previousAmount,
            oldAmount: item.amount,
            oldNewAmount: item.newAmount,
            calculatedNewAmount: currentNewAmount
        });
        
        // Set previousAmount to the newAmount from this iteration
        item.previousAmount = currentNewAmount;
        // Set amount to match previousAmount
        item.amount = currentNewAmount;
        // Initialize newAmount to the same value (will be adjusted in new iteration)
        item.newAmount = currentNewAmount;
        
        console.log(`After setup:`, {
            newPreviousAmount: item.previousAmount,
            newAmount: item.amount,
            newNewAmount: item.newAmount
        });
        
        // Clear extramile attributes for new iteration (they are per-iteration)
        item.attributes = [];
        // Avatar is already in the item, no need to modify it - it carries forward automatically
    });

    // Initialize bandwidth to 0 for new iteration
    currentCalculation.bandwidthPercent = 0;
    
    // Initialize billable goal to 0 for new iteration
    currentCalculation.billableGoal = 0;

    // Calculate new total budget based on bandwidth
    calculateTotalBudgetFromBandwidth();

    console.log('Saving iteration to backend...');
    
    // Save to backend
    await dataManager.updateCalculation(calculationId, currentCalculation);

    console.log('Iteration saved successfully!');

    await Modal.success(
        `Version ${snapshot.versionNumber} has been saved. You can now modify values for the new version.`,
        'Iteration Created'
    );

    console.log('About to reload page...');
    
    // Reload to show new version
    window.location.reload();
    
    } catch (error) {
        console.error('ERROR in createIteration:', error);
        await Modal.error(`Failed to create iteration: ${error.message}`, 'Error');
    }
}

// Switch version
function switchVersion() {
    const selector = document.getElementById('versionSelector');
    const selectedVersion = parseInt(selector.value);
    
    // If selecting the latest/current version (last index), remove version parameter
    if (selectedVersion === currentCalculation.iterations.length) {
        window.location.href = `calculation.html?id=${calculationId}`;
    } else {
        window.location.href = `calculation.html?id=${calculationId}&version=${selectedVersion}`;
    }
}

// View latest version
function viewLatestVersion() {
    window.location.href = `calculation.html?id=${calculationId}`;
}

// Delete calculation
async function deleteCalculation() {
    const confirmed = await Modal.confirm(
        'Are you sure you want to delete this calculation? This action cannot be undone.',
        'Delete Calculation',
        { 
            confirmText: 'Delete', 
            cancelText: 'Cancel',
            danger: true 
        }
    );
    
    if (confirmed) {
        await dataManager.deleteCalculation(calculationId);
        await Modal.success('Calculation deleted successfully!', 'Deleted');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    }
}

// Back to list
function goBack() {
    window.location.href = 'index.html';
}


// Get historical data for an item across all iterations
function getItemHistory(itemId) {
    const history = [];
    
    // Find the current item to check when they were hired
    const currentItem = currentCalculation.items.find(it => it.id === itemId);
    if (!currentItem) return history;
    
    const hiredInIteration = currentItem.hiredInIteration !== undefined ? currentItem.hiredInIteration : 0;
    
    // Add all previous iterations (but only from when they were hired)
    if (currentCalculation.iterations) {
        for (let i = hiredInIteration; i < currentCalculation.iterations.length; i++) {
            const iteration = currentCalculation.iterations[i];
            // Try to find by ID first, fallback to name for backward compatibility
            let item = iteration.items.find(it => it.id === itemId);
            if (!item) {
                item = iteration.items.find(it => it.name === currentItem.name);
            }
            if (item) {
                history.push({
                    version: i + 1,
                    amount: item.amount,
                    performance: item.performance !== undefined ? item.performance : 2.0,
                    date: iteration.iterationDate,
                    iterationName: iteration.name || currentCalculation.name
                });
            }
        }
    }
    
    // Add current version
    if (currentItem) {
        const currentAmount = currentItem.newAmount !== undefined ? currentItem.newAmount : currentItem.amount;
        const currentPerformance = currentItem.performance !== undefined ? currentItem.performance : 2.0;
        history.push({
            version: (currentCalculation.iterations?.length || 0) + 1,
            amount: currentAmount,
            performance: currentPerformance,
            date: currentCalculation.updatedAt,
            isCurrent: true,
            iterationName: currentCalculation.name
        });
    }
    
    return history;
}

// Get performance history for an item
function getPerformanceHistory(itemId) {
    const history = [];
    
    // Find the current item to check when they were hired
    const currentItem = currentCalculation.items.find(it => it.id === itemId);
    if (!currentItem) return history;
    
    const hiredInIteration = currentItem.hiredInIteration !== undefined ? currentItem.hiredInIteration : 0;
    
    // Add all previous iterations (but only from when they were hired)
    if (currentCalculation.iterations) {
        for (let i = hiredInIteration; i < currentCalculation.iterations.length; i++) {
            const iteration = currentCalculation.iterations[i];
            // Try to find by ID first, fallback to name for backward compatibility
            let item = iteration.items.find(it => it.id === itemId);
            if (!item) {
                item = iteration.items.find(it => it.name === currentItem.name);
            }
            if (item) {
                history.push({
                    version: i + 1,
                    performance: item.performance !== undefined ? item.performance : 2.0,
                    date: iteration.iterationDate,
                    iterationName: iteration.name || currentCalculation.name
                });
            }
        }
    }
    
    // Add current version
    if (currentItem) {
        const currentPerformance = currentItem.performance !== undefined ? currentItem.performance : 2.0;
        history.push({
            version: (currentCalculation.iterations?.length || 0) + 1,
            performance: currentPerformance,
            date: currentCalculation.updatedAt,
            isCurrent: true,
            iterationName: currentCalculation.name
        });
    }
    
    return history;
}

// Get extramile score history for an item
function getExtramileHistory(itemId) {
    const history = [];
    
    // Find the current item to check when they were hired
    const currentItem = currentCalculation.items.find(it => it.id === itemId);
    if (!currentItem) return history;
    
    const hiredInIteration = currentItem.hiredInIteration !== undefined ? currentItem.hiredInIteration : 0;
    
    // Add all previous iterations (but only from when they were hired)
    if (currentCalculation.iterations) {
        for (let i = hiredInIteration; i < currentCalculation.iterations.length; i++) {
            const iteration = currentCalculation.iterations[i];
            // Try to find by ID first, fallback to name for backward compatibility
            let item = iteration.items.find(it => it.id === itemId);
            if (!item) {
                item = iteration.items.find(it => it.name === currentItem.name);
            }
            if (item) {
                // Calculate total extramile score for this iteration
                let extramileScore = 0;
                if (item.attributes && item.attributes.length > 0) {
                    extramileScore = item.attributes.reduce((sum, attr) => {
                        return sum + (parseInt(attr.value) || 0);
                    }, 0);
                }
                history.push({
                    version: i + 1,
                    score: extramileScore,
                    date: iteration.iterationDate,
                    iterationName: iteration.name || currentCalculation.name
                });
            }
        }
    }
    
    // Add current version
    if (currentItem) {
        let currentScore = 0;
        if (currentItem.attributes && currentItem.attributes.length > 0) {
            currentScore = currentItem.attributes.reduce((sum, attr) => {
                return sum + (parseInt(attr.value) || 0);
            }, 0);
        }
        history.push({
            version: (currentCalculation.iterations?.length || 0) + 1,
            score: currentScore,
            date: currentCalculation.updatedAt,
            isCurrent: true,
            iterationName: currentCalculation.name
        });
    }
    
    return history;
}

// Generate salary trend chart - REBUILT FROM SCRATCH
function generateTrendGraph(history, currentLiveAmount) {
    if (!history || history.length < 2) return '';
    
    // Use live amount for the current point if provided
    if (currentLiveAmount !== undefined && currentLiveAmount !== null) {
        history = history.map(h => {
            if (h.isCurrent) {
                return { ...h, amount: currentLiveAmount };
            }
            return h;
        });
    }
    
    const amounts = history.map(h => h.amount);
    const maxAmount = Math.max(...amounts);
    const minAmount = Math.min(...amounts);
    const range = maxAmount - minAmount || 1;
    
    // Simple coordinate system: 0-100 for both x and y
    const chartWidth = 100;
    const chartHeight = 50;
    
    // Calculate point positions
    const points = history.map((item, index) => {
        const x = (index / (history.length - 1)) * chartWidth;
        const normalizedValue = (item.amount - minAmount) / range;
        const y = chartHeight - (normalizedValue * chartHeight);
        return { 
            x, 
            y, 
            amount: item.amount, 
            version: item.version, 
            date: item.date, 
            isCurrent: item.isCurrent,
            iterationName: item.iterationName 
        };
    });
    
    // Create SVG path
    const pathData = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x},${p.y}`).join(' ');
    
    // Create dots HTML
    const dotsHtml = points.map(p => `
        <circle cx="${p.x}" cy="${p.y}" r="${p.isCurrent ? 4 : 3}" 
                fill="#3b82f6" stroke="white" stroke-width="1.5"
                class="salary-dot ${p.isCurrent ? 'current' : ''}"
                data-version="${p.iterationName || 'v' + p.version}"
                data-amount="$${p.amount.toFixed(2)}"
                onmouseover="showChartTooltip(event, '${p.iterationName || 'v' + p.version}: $${p.amount.toFixed(2)}')"
                onmouseout="hideChartTooltip()" />
    `).join('');
    
    // Create labels HTML (positioned to match dots exactly)
    const labelsHtml = points.map(p => `
        <div class="chart-label" style="left: ${p.x}%;">${p.iterationName || 'v' + p.version}</div>
    `).join('');
    
    // Get current value
    const currentPoint = points.find(p => p.isCurrent);
    const currentValue = currentPoint ? `$${currentPoint.amount.toFixed(2)}` : '';
    
    return `
        <div class="trend-chart-container">
            <div class="trend-chart-header">
                <div class="trend-chart-title">SALARY:</div>
                <div class="trend-chart-current">Current: ${currentValue}</div>
            </div>
            <div class="trend-chart-wrapper">
                <svg viewBox="0 0 ${chartWidth} ${chartHeight}" preserveAspectRatio="none" class="trend-svg-chart">
                    <path d="${pathData}" fill="none" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                    ${dotsHtml}
                </svg>
            </div>
            <div class="trend-chart-labels">
                ${labelsHtml}
            </div>
            <div class="trend-chart-info">Min: $${minAmount.toFixed(2)} | Max: $${maxAmount.toFixed(2)}</div>
        </div>
    `;
}

// Generate performance trend chart - REBUILT FROM SCRATCH
function generatePerformanceTrendGraph(history, currentLivePerformance) {
    if (!history || history.length < 2) return '';
    
    // Use live performance for the current point if provided
    if (currentLivePerformance !== undefined && currentLivePerformance !== null) {
        history = history.map(h => {
            if (h.isCurrent) {
                return { ...h, performance: currentLivePerformance };
            }
            return h;
        });
    }
    
    const performances = history.map(h => h.performance);
    const minPerf = Math.min(...performances);
    const maxPerf = Math.max(...performances);
    
    // Simple coordinate system: 0-100 for x, 0-50 for y
    const chartWidth = 100;
    const chartHeight = 50;
    
    // Performance color mapping (same as slider)
    const getPerformanceColor = (perf) => {
        if (perf < 1.0) return '#ef4444'; // red
        if (perf < 2.0) return '#f97316'; // orange
        if (perf < 3.0) return '#22c55e'; // green
        if (perf < 4.0) return '#3b82f6'; // blue
        return '#a855f7'; // purple
    };
    
    // Calculate point positions (scale 0-4)
    const points = history.map((item, index) => {
        const x = (index / (history.length - 1)) * chartWidth;
        const y = chartHeight - ((item.performance / 4.0) * chartHeight);
        return { 
            x, 
            y, 
            performance: item.performance, 
            version: item.version, 
            date: item.date, 
            isCurrent: item.isCurrent,
            color: getPerformanceColor(item.performance),
            iterationName: item.iterationName
        };
    });
    
    // Create line segments with gradients
    const segmentsHtml = points.slice(0, -1).map((p, i) => {
        const nextP = points[i + 1];
        const gradId = `perf-grad-${i}`;
        
        // If same color, use solid line
        if (p.color === nextP.color) {
            return `
                <line x1="${p.x}" y1="${p.y}" x2="${nextP.x}" y2="${nextP.y}" 
                      stroke="${p.color}" stroke-width="2.5" stroke-linecap="round" />
            `;
        }
        
        // Different colors - create gradient
        return `
            <defs>
                <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="${p.color}" />
                    <stop offset="100%" stop-color="${nextP.color}" />
                </linearGradient>
            </defs>
            <line x1="${p.x}" y1="${p.y}" x2="${nextP.x}" y2="${nextP.y}" 
                  stroke="url(#${gradId})" stroke-width="2.5" stroke-linecap="round" />
        `;
    }).join('');
    
    // Create dots HTML
    const dotsHtml = points.map(p => `
        <circle cx="${p.x}" cy="${p.y}" r="${p.isCurrent ? 4 : 3}" 
                fill="${p.color}" stroke="white" stroke-width="1.5"
                class="performance-dot ${p.isCurrent ? 'current' : ''}"
                data-version="${p.iterationName || 'v' + p.version}"
                data-performance="${p.performance.toFixed(1)}"
                onmouseover="showChartTooltip(event, '${p.iterationName || 'v' + p.version}: ${p.performance.toFixed(1)}')"
                onmouseout="hideChartTooltip()" />
    `).join('');
    
    // Create labels HTML (positioned to match dots exactly)
    const labelsHtml = points.map(p => `
        <div class="chart-label" style="left: ${p.x}%;">${p.iterationName || 'v' + p.version}</div>
    `).join('');
    
    // Get current value
    const currentPoint = points.find(p => p.isCurrent);
    const currentValue = currentPoint ? currentPoint.performance.toFixed(1) : '';
    const currentColor = currentPoint ? currentPoint.color : '#666';
    
    // Grid lines for 0-4 scale
    const gridLines = [0, 1, 2, 3, 4].map(level => {
        const y = chartHeight - ((level / 4.0) * chartHeight);
        const opacity = (level === 0 || level === 4) ? 0.3 : 0.15;
        return `<line x1="0" y1="${y}" x2="${chartWidth}" y2="${y}" stroke="#999" stroke-width="0.5" opacity="${opacity}" stroke-dasharray="${level === 0 || level === 4 ? '0' : '2,2'}" />`;
    }).join('');
    
    return `
        <div class="trend-chart-container performance-chart">
            <div class="trend-chart-header">
                <div class="trend-chart-title">PERFORMANCE:</div>
                <div class="trend-chart-current" style="color: ${currentColor};">Current: ${currentValue}</div>
            </div>
            <div class="trend-chart-wrapper">
                <svg viewBox="0 0 ${chartWidth} ${chartHeight}" preserveAspectRatio="none" class="trend-svg-chart">
                    ${gridLines}
                    ${segmentsHtml}
                    ${dotsHtml}
                </svg>
            </div>
            <div class="trend-chart-labels">
                ${labelsHtml}
            </div>
            <div class="trend-chart-info">Min: ${minPerf.toFixed(1)} | Max: ${maxPerf.toFixed(1)} (Scale: 0-4)</div>
        </div>
    `;
}

// Generate extramile trend chart
function generateExtramileTrendGraph(history) {
    if (!history || history.length < 2) return '';
    
    const scores = history.map(h => h.score);
    const minScore = Math.min(...scores, -5); // Ensure we show at least -5 to +5 range
    const maxScore = Math.max(...scores, 5);
    
    // Simple coordinate system: 0-100 for x, 0-50 for y
    const chartWidth = 100;
    const chartHeight = 50;
    
    // Calculate points
    const points = history.map((h, i) => {
        const x = (i / (history.length - 1)) * chartWidth;
        const normalizedScore = maxScore !== minScore 
            ? ((h.score - minScore) / (maxScore - minScore))
            : 0.5;
        const y = chartHeight - (normalizedScore * chartHeight);
        
        // Color based on score value
        let color;
        if (h.score > 0) {
            color = '#10b981'; // Green for positive
        } else if (h.score < 0) {
            color = '#ef4444'; // Red for negative
        } else {
            color = '#94a3b8'; // Gray for neutral
        }
        
        return {
            x,
            y,
            score: h.score,
            version: h.version,
            isCurrent: h.isCurrent,
            color,
            iterationName: h.iterationName
        };
    });
    
    // Create gradient lines between points
    const linesHtml = points.slice(0, -1).map((p, i) => {
        const nextP = points[i + 1];
        const gradId = `extramile-grad-${i}`;
        return `
            <defs>
                <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="${p.color}" />
                    <stop offset="100%" stop-color="${nextP.color}" />
                </linearGradient>
            </defs>
            <line x1="${p.x}" y1="${p.y}" x2="${nextP.x}" y2="${nextP.y}" 
                  stroke="url(#${gradId})" stroke-width="2.5" stroke-linecap="round" />
        `;
    }).join('');
    
    // Create dots HTML
    const dotsHtml = points.map(p => `
        <circle cx="${p.x}" cy="${p.y}" r="${p.isCurrent ? 4 : 3}" 
                fill="${p.color}" stroke="white" stroke-width="1.5"
                class="extramile-dot ${p.isCurrent ? 'current' : ''}"
                data-version="${p.iterationName || 'v' + p.version}"
                data-score="${p.score > 0 ? '+' : ''}${p.score}"
                onmouseover="showChartTooltip(event, '${p.iterationName || 'v' + p.version}: ${p.score > 0 ? '+' : ''}${p.score}')"
                onmouseout="hideChartTooltip()" />
    `).join('');
    
    // Create labels HTML
    const labelsHtml = points.map(p => `
        <div class="chart-label" style="left: ${p.x}%;">${p.iterationName || 'v' + p.version}</div>
    `).join('');
    
    // Get current value
    const currentPoint = points.find(p => p.isCurrent);
    const currentValue = currentPoint ? `${currentPoint.score > 0 ? '+' : ''}${currentPoint.score}` : '0';
    const currentColor = currentPoint ? currentPoint.color : '#94a3b8';
    
    // Grid line for zero
    const zeroY = maxScore !== minScore 
        ? chartHeight - ((0 - minScore) / (maxScore - minScore)) * chartHeight
        : chartHeight / 2;
    const zeroLine = `<line x1="0" y1="${zeroY}" x2="${chartWidth}" y2="${zeroY}" stroke="#999" stroke-width="1" opacity="0.3" stroke-dasharray="2,2" />`;
    
    return `
        <div class="trend-chart-container extramile-chart">
            <div class="trend-chart-header">
                <div class="trend-chart-title">EXTRAMILE:</div>
                <div class="trend-chart-current" style="color: ${currentColor};">${currentValue}</div>
            </div>
            <div class="trend-chart-wrapper">
                <svg viewBox="0 0 ${chartWidth} ${chartHeight}" preserveAspectRatio="none" class="trend-svg-chart">
                    ${zeroLine}
                    ${linesHtml}
                    ${dotsHtml}
                </svg>
            </div>
            <div class="trend-chart-labels">
                ${labelsHtml}
            </div>
            <div class="trend-chart-info">Min: ${minScore} | Max: ${maxScore}</div>
        </div>
    `;
}

// Chart tooltip functions - REBUILT
function showChartTooltip(event, content) {
    let tooltip = document.getElementById('chart-tooltip');
    if (!tooltip) {
        tooltip = document.createElement('div');
        tooltip.id = 'chart-tooltip';
        tooltip.className = 'chart-tooltip';
        document.body.appendChild(tooltip);
    }
    
    tooltip.innerHTML = content;
    tooltip.style.display = 'block';
    tooltip.style.left = (event.clientX + 10) + 'px';
    tooltip.style.top = (event.clientY - 30) + 'px';
}

function hideChartTooltip() {
    const tooltip = document.getElementById('chart-tooltip');
    if (tooltip) {
        tooltip.style.display = 'none';
    }
}

// Event Listeners - Initialize after DOM is ready
function initializeEventListeners() {
    console.log('=== INITIALIZING EVENT LISTENERS ===');
    
    document.getElementById('backBtn').addEventListener('click', goBack);
    document.getElementById('addItemBtn').addEventListener('click', addItem);
    document.getElementById('deleteBtn').addEventListener('click', deleteCalculation);

    const iterateBtn = document.getElementById('iterateBtn');
    console.log('Iterate button found:', iterateBtn, 'Display:', iterateBtn?.style.display, 'Disabled:', iterateBtn?.disabled);
    if (iterateBtn) {
        iterateBtn.addEventListener('click', createIteration);
        console.log('✓ Iterate button click listener attached');
    } else {
        console.error('ERROR: iterateBtn not found!');
    }

    document.getElementById('versionSelector').addEventListener('change', switchVersion);
    document.getElementById('viewLatestBtn').addEventListener('click', viewLatestVersion);
    document.getElementById('autoBalanceBtn').addEventListener('click', autoBalance);
    
    const totalBudgetInput = document.getElementById('totalBudget');
    totalBudgetInput.addEventListener('input', (e) => {
        formatCurrencyInput(e);
    });
    totalBudgetInput.addEventListener('change', () => {
        currentCalculation.totalBudget = parseCurrency(totalBudgetInput.value);
        updateSummary();
        triggerAutoSave();
    });
    
    document.getElementById('bandwidthPercent').addEventListener('input', updateBandwidthPercent);
    document.getElementById('calculationName').addEventListener('input', () => {
        currentCalculation.name = document.getElementById('calculationName').value;
        triggerAutoSave();
    });

    // Billable goal slider and input sync
    document.getElementById('billableGoalSlider').addEventListener('input', (e) => {
        const value = parseInt(e.target.value);
        document.getElementById('billableGoal').value = value;
        currentCalculation.billableGoal = value;
        updateBillableGoalHistoryChart();
        updateAllUtilizationIndicators();
        triggerAutoSave();
    });

    document.getElementById('billableGoal').addEventListener('input', (e) => {
        let value = parseInt(e.target.value) || 0;
        if (value < 0) value = 0;
        if (value > 100) value = 100;
        e.target.value = value;
        document.getElementById('billableGoalSlider').value = value;
        currentCalculation.billableGoal = value;
        updateBillableGoalHistoryChart();
        updateAllUtilizationIndicators();
        triggerAutoSave();
    });

    // Bandwidth slider and input sync
    document.getElementById('bandwidthSlider').addEventListener('input', (e) => {
        const value = parseFloat(e.target.value);
        document.getElementById('bandwidthPercent').value = value;
        updateBandwidthPercent();
    });

    document.getElementById('bandwidthPercent').addEventListener('input', (e) => {
        let value = parseFloat(e.target.value) || 0;
        if (value < 0) value = 0;
        if (value > 100) value = 100;
        e.target.value = value;
        document.getElementById('bandwidthSlider').value = value;
        updateBandwidthPercent();
    });
    
    console.log('✓ All event listeners initialized');
}

// Initialize event listeners after DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeEventListeners);
} else {
    initializeEventListeners();
}

// Load on page load
loadCalculation();

// Initialize language selector after DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLanguageSelector);
} else {
    initLanguageSelector();
}

// Event delegation for remove attribute buttons
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('remove-attribute-btn')) {
        console.log('Remove button clicked!', e.target);
        const itemIndex = parseInt(e.target.getAttribute('data-item-index'));
        const attrIndex = parseInt(e.target.getAttribute('data-attr-index'));
        console.log('Parsed indices:', { itemIndex, attrIndex });
        
        if (!isNaN(itemIndex) && !isNaN(attrIndex)) {
            removeAttribute(itemIndex, attrIndex);
        } else {
            console.error('Invalid indices from button:', { itemIndex, attrIndex });
        }
    }
});

// Event delegation for attribute name textarea
document.addEventListener('change', function(e) {
    if (e.target.classList.contains('attribute-name-input')) {
        const itemIndex = parseInt(e.target.getAttribute('data-item-index'));
        const attrIndex = parseInt(e.target.getAttribute('data-attr-index'));
        
        if (!isNaN(itemIndex) && !isNaN(attrIndex)) {
            updateAttributeName(itemIndex, attrIndex, e.target.value);
        }
    }
    
    // Handle new amount field change (when user finishes editing)
    if (e.target.classList.contains('new-amount-field')) {
        const itemIndex = parseInt(e.target.getAttribute('data-index'));
        if (!isNaN(itemIndex)) {
            updateItemNewAmount(itemIndex, parseCurrency(e.target.value));
        }
    }
    
    // Handle exclude checkbox
    if (e.target.classList.contains('exclude-checkbox')) {
        const itemIndex = parseInt(e.target.getAttribute('data-item-index'));
        if (!isNaN(itemIndex)) {
            const item = currentCalculation.items[itemIndex];
            item.excludeFromCalculations = e.target.checked;
            
            // Show/hide justification textarea
            const itemElement = document.querySelector(`.budget-item[data-item-index="${itemIndex}"]`);
            if (itemElement) {
                const justificationGroup = itemElement.querySelector('.exclusion-justification-group');
                const justificationTextarea = itemElement.querySelector('.exclusion-justification-textarea');
                const errorMsg = itemElement.querySelector('.exclusion-error');
                
                if (e.target.checked) {
                    justificationGroup.style.display = 'block';
                    setTimeout(() => justificationTextarea.focus(), 100);
                    
                    // Add visual indicators
                    itemElement.classList.add('excluded-employee');
                    
                    // Add excluded badge if it doesn't exist
                    if (!itemElement.querySelector('.excluded-badge')) {
                        const badge = document.createElement('div');
                        badge.className = 'excluded-badge';
                        badge.textContent = '⚠️ Excluded from Calculations';
                        const mainSection = itemElement.querySelector('.budget-item-main');
                        if (mainSection) {
                            itemElement.insertBefore(badge, mainSection);
                        }
                    }
                    
                    // Validate that justification exists
                    if (!item.exclusionJustification || item.exclusionJustification.trim() === '') {
                        errorMsg.style.display = 'block';
                        justificationTextarea.style.borderColor = '#e74c3c';
                    }
                } else {
                    justificationGroup.style.display = 'none';
                    errorMsg.style.display = 'none';
                    justificationTextarea.style.borderColor = '';
                    
                    // Remove visual indicators
                    itemElement.classList.remove('excluded-employee');
                    const badge = itemElement.querySelector('.excluded-badge');
                    if (badge) {
                        badge.remove();
                    }
                    
                    // Clear justification when unchecking
                    item.exclusionJustification = '';
                }
                
                // Recalculate summary to reflect exclusion
                updateSummary();
                updateAllItemsVisuals();
                triggerAutoSave();
            }
        }
    }
    
    // Handle justification textarea
    if (e.target.classList.contains('exclusion-justification-textarea')) {
        const itemIndex = parseInt(e.target.getAttribute('data-item-index'));
        if (!isNaN(itemIndex)) {
            const item = currentCalculation.items[itemIndex];
            item.exclusionJustification = e.target.value;
            
            // Validate justification
            const itemElement = document.querySelector(`.budget-item[data-item-index="${itemIndex}"]`);
            if (itemElement) {
                const errorMsg = itemElement.querySelector('.exclusion-error');
                
                if (item.excludeFromCalculations && (!e.target.value || e.target.value.trim() === '')) {
                    errorMsg.style.display = 'block';
                    e.target.style.borderColor = '#e74c3c';
                } else {
                    errorMsg.style.display = 'none';
                    e.target.style.borderColor = '';
                }
            }
            
            triggerAutoSave();
        }
    }
});

// Event delegation for attribute value slider
document.addEventListener('input', function(e) {
    if (e.target.classList.contains('extramile-slider')) {
        const itemIndex = parseInt(e.target.getAttribute('data-item-index'));
        const attrIndex = parseInt(e.target.getAttribute('data-attr-index'));
        
        if (!isNaN(itemIndex) && !isNaN(attrIndex)) {
            updateAttributeValue(itemIndex, attrIndex, e.target.value);
        }
    }
    
    // Handle new amount slider input
    if (e.target.classList.contains('new-amount-slider')) {
        const itemIndex = parseInt(e.target.getAttribute('data-index'));
        if (!isNaN(itemIndex)) {
            updateItemNewAmountFromSlider(itemIndex, e.target.value);
        }
    }
    
    // Handle new amount field input (only format during typing)
    if (e.target.classList.contains('new-amount-field')) {
        formatCurrencyInput(e);
    }
});

// Event delegation for new amount field change (when user finishes editing)
document.addEventListener('change', function(e) {
    if (e.target.classList.contains('new-amount-field')) {
        const itemIndex = parseInt(e.target.getAttribute('data-index'));
        if (!isNaN(itemIndex)) {
            updateItemNewAmount(itemIndex, parseCurrency(e.target.value));
        }
    }
});

