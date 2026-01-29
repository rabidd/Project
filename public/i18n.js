// Localization Manager
class LocalizationManager {
    constructor() {
        this.currentLocale = 'en';
        this.locales = {};
        this.listeners = [];
    }
    
    // Register a locale
    registerLocale(localeData) {
        this.locales[localeData.code] = localeData;
    }
    
    // Set current locale
    setLocale(code) {
        if (!this.locales[code]) {
            console.error(`Locale ${code} not found`);
            return false;
        }
        
        this.currentLocale = code;
        localStorage.setItem('preferredLocale', code);
        
        // Notify listeners
        this.listeners.forEach(callback => callback(code));
        
        return true;
    }
    
    // Get current locale
    getLocale() {
        return this.currentLocale;
    }
    
    // Get locale data
    getLocaleData() {
        return this.locales[this.currentLocale];
    }
    
    // Get translation by path
    t(path, replacements = {}) {
        const locale = this.getLocaleData();
        if (!locale) return path;
        
        // Navigate through the path (e.g., 'buttons.addItem')
        const keys = path.split('.');
        let value = locale;
        
        for (const key of keys) {
            if (value[key] === undefined) {
                console.warn(`Translation key not found: ${path}`);
                return path;
            }
            value = value[key];
        }
        
        // Replace placeholders like {{amount}}
        if (typeof value === 'string') {
            return value.replace(/\{\{(\w+)\}\}/g, (match, key) => {
                return replacements[key] !== undefined ? replacements[key] : match;
            });
        }
        
        return value;
    }
    
    // Subscribe to locale changes
    onChange(callback) {
        this.listeners.push(callback);
    }
    
    // Get available locales
    getAvailableLocales() {
        return Object.values(this.locales).map(locale => ({
            code: locale.code,
            name: locale.name
        }));
    }
    
    // Initialize from localStorage
    init() {
        const savedLocale = localStorage.getItem('preferredLocale');
        if (savedLocale && this.locales[savedLocale]) {
            this.currentLocale = savedLocale;
        }
    }
}

// Create global instance
const i18n = new LocalizationManager();

// Helper function for easier access
function t(path, replacements) {
    return i18n.t(path, replacements);
}
