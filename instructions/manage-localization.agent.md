# Manage Localization

- Localization system supports multiple languages with language-specific field configurations.
- Each language can have different title options and custom fields.
- Translations stored in `public/locales/[code].js` files (e.g., `en.js`, `ru.js`).
- Use `i18n.js` localization manager for translation management.

## File Structure

- `public/i18n.js` - Core localization manager with `LocalizationManager` class.
- `public/locales/en.js` - English translations (default).
- `public/locales/ru.js` - Russian translations with custom fields.
- Each locale file exports object with `code`, `name`, and translation keys.

## Adding New Language

- Create new file in `public/locales/[language-code].js`.
- Copy structure from `en.js` or `ru.js` as template.
- Translate all strings in structure.
- Customize `titleOptions.titles` array for language-specific job titles.
- Add `customFields` section for language-specific additional fields.
- Register locale in application initialization with `i18n.registerLocale(localeData)`.

## Translation Keys Structure

```javascript
{
    code: 'en',
    name: 'English',
    nav: { ... },
    buttons: { ... },
    fields: { ... },
    performance: { levels: { ... } },
    utilization: { ... },
    percentile: { ... },
    indicators: { ... },
    modals: { ... },
    titleOptions: {
        selectTitle: 'Select Title',
        titles: ['A0', 'A1', ...] // Language-specific titles
    },
    customFields: { ... } // Language-specific additional fields
}
```

## Using Translations in Code

- Get translation: `i18n.t('buttons.addItem')` or `t('buttons.addItem')`.
- With replacements: `i18n.t('modals.autobalance.success', { amount: '1000', percent: '5' })`.
- Get current locale: `i18n.getLocale()` returns code like 'en' or 'ru'.
- Set locale: `i18n.setLocale('ru')` switches to Russian.
- Listen to changes: `i18n.onChange((newLocale) => { ... })` for dynamic UI updates.

## Language-Specific Field Sets

- English version uses standard title codes: `A0, A1, A2, A3, A4, A5, B1, B2, B3, B4, B5, C`.
- Russian version uses descriptive titles: `Junior Developer, Middle Developer, Senior Developer, Team Lead, Architect, Manager, Senior Manager, Director`.
- Russian version includes `customFields` like `department`, `hireDate`, `lastReview`, `location`.
- Access custom fields: `i18n.t('customFields.department')` returns localized label.
- Check if locale has custom fields: `i18n.getLocaleData().customFields !== undefined`.

## Rendering Language-Specific UI

- Render title dropdown: Use `i18n.t('titleOptions.titles')` array for options.
- Render custom fields: Check if `customFields` exists in locale data before rendering.
- Update all labels: Call translation function for every displayed text.
- Re-render on locale change: Subscribe to `i18n.onChange()` and update DOM.

## Best Practices

- Always use translation keys, never hardcode strings in HTML/JS.
- Group related translations under common parent keys.
- Use placeholder syntax `{{key}}` for dynamic values in translations.
- Keep translation keys descriptive and hierarchical (e.g., `modals.createIteration.title`).
- Test each language thoroughly after adding translations.
- Document any language-specific business logic in locale file comments.
- Use consistent formatting for currency, dates, numbers per locale.

## Implementation in calculation.html/calculation.js

- Load locale files in HTML: `<script src="locales/en.js"></script>`.
- Initialize after DOM loaded: Register locales then call `i18n.init()`.
- Replace all hardcoded strings with `t('key')` function calls.
- Render title dropdown dynamically from `titleOptions.titles` array.
- Add locale selector UI element for switching languages.
- Store selected locale in localStorage for persistence.
- Re-render affected UI elements when locale changes.
