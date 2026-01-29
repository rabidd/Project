// Data Storage Manager with API calls
class DataManager {
    constructor() {
        this.apiUrl = 'http://localhost:3000/api/calculations';
    }

    // Get all calculations
    async getAllCalculations() {
        try {
            const response = await fetch(this.apiUrl);
            return await response.json();
        } catch (error) {
            console.error('Error fetching calculations:', error);
            return [];
        }
    }

    // Get single calculation by ID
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

    // Create new calculation
    async createCalculation(name = 'New Calculation') {
        try {
            const response = await fetch(this.apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name })
            });
            return await response.json();
        } catch (error) {
            console.error('Error creating calculation:', error);
            return null;
        }
    }

    // Update calculation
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

    // Delete calculation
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

// Initialize Data Manager
const dataManager = new DataManager();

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
        updatePageLabels();
    }, 0);
}

// Language selector functionality
function initLanguageSelector() {
    const langBtn = document.getElementById('langBtn');
    const langDropdown = document.getElementById('langDropdown');
    const langOptions = document.querySelectorAll('.lang-option');
    
    if (!langBtn || !langDropdown) return;
    
    langBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        langDropdown.classList.toggle('show');
    });
    
    document.addEventListener('click', () => {
        langDropdown.classList.remove('show');
    });
    
    langOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            e.stopPropagation();
            const lang = option.dataset.lang;
            
            if (i18n.getLocale() !== lang) {
                i18n.setLocale(lang);
                updateLanguageUI();
                langDropdown.classList.remove('show');
            }
        });
    });
}

function updateLanguageUI() {
    const currentLang = i18n.getLocale();
    const langFlag = document.getElementById('currentLangFlag');
    const langCode = document.getElementById('currentLangCode');
    const langOptions = document.querySelectorAll('.lang-option');
    
    if (langFlag && langCode) {
        langFlag.textContent = currentLang === 'en' ? '🇬🇧' : '🇷🇺';
        langCode.textContent = currentLang.toUpperCase();
    }
    
    langOptions.forEach(option => {
        if (option.dataset.lang === currentLang) {
            option.classList.add('active');
        } else {
            option.classList.remove('active');
        }
    });
    
    updatePageLabels();
    loadCalculations();
}

function updatePageLabels() {
    document.title = t('nav.home');
    const header = document.querySelector('header h1');
    if (header) header.textContent = t('nav.home');
    
    const newCalcBtn = document.getElementById('newCalculationBtn');
    if (newCalcBtn) newCalcBtn.textContent = t('buttons.createNew');
    
    const calcListHeading = document.querySelector('.calculations-list h2');
    if (calcListHeading) calcListHeading.textContent = t('list.title');
}

// Load and display calculations
async function loadCalculations() {
    const calculations = await dataManager.getAllCalculations();
    const listContainer = document.getElementById('calculationsList');

    if (calculations.length === 0) {
        listContainer.innerHTML = `<div class="empty-state">${t('list.noCalculations')}</div>`;
        return;
    }

    listContainer.innerHTML = calculations.map(calc => {
        const totalDistributed = calc.items.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);
        const itemCount = calc.items.length;
        
        // Generate versions list
        const hasIterations = calc.iterations && calc.iterations.length > 0;
        let versionsHTML = '';
        
        if (hasIterations) {
            // Reverse iterations to show latest first
            const reversedIterations = [...calc.iterations].reverse();
            
            versionsHTML = `
                <div class="versions-section">
                    <h4>${t('list.versions')}</h4>
                    <div class="versions-list">
                        <div class="version-item current" onclick="event.stopPropagation(); openCalculation('${calc.id}')">
                            <span class="version-number">V${calc.iterations.length + 1}</span>
                            <span class="version-date version-current">${t('list.current')}</span>
                        </div>
                        ${reversedIterations.map((iteration, reverseIndex) => {
                            const originalIndex = calc.iterations.length - 1 - reverseIndex;
                            return `
                            <div class="version-item" onclick="event.stopPropagation(); openCalculation('${calc.id}', ${originalIndex})">
                                <span class="version-number">V${originalIndex + 1}</span>
                                <span class="version-date">${new Date(iteration.iterationDate).toLocaleDateString()}</span>
                            </div>
                        `;
                        }).join('')}
                    </div>
                </div>
            `;
        }
        
        return `
            <div class="calculation-card" onclick="openCalculation('${calc.id}')">
                <h3>${calc.name}</h3>
                <p>${t('list.totalBudget')}: $${(calc.totalBudget || 0).toFixed(2)}</p>
                <p>${t('list.distributed')}: $${totalDistributed.toFixed(2)}</p>
                <p>${t('list.items')}: ${itemCount}</p>
                <p style="font-size: 12px; color: #999;">${t('list.lastUpdated')}: ${new Date(calc.updatedAt).toLocaleString()}</p>
                ${versionsHTML}
            </div>
        `;
    }).join('');
}

// Create new calculation
async function createNewCalculation() {
    const newCalc = await dataManager.createCalculation('New Calculation');
    if (newCalc) {
        window.location.href = `calculation.html?id=${newCalc.id}`;
    }
}

// Open existing calculation
function openCalculation(id, versionIndex = null) {
    if (versionIndex !== null) {
        window.location.href = `calculation.html?id=${id}&version=${versionIndex}`;
    } else {
        window.location.href = `calculation.html?id=${id}`;
    }
}

// Export data to JSON file
// Event Listeners
document.getElementById('newCalculationBtn').addEventListener('click', createNewCalculation);

// Load calculations on page load
loadCalculations();

// Initialize language selector after DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLanguageSelector);
} else {
    initLanguageSelector();
}
