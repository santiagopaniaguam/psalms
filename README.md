# Psalms Search Engine

A beautiful, responsive web application for searching and reading all 150 Psalms in both King James Version (KJV) and World English Bible (WEB) translations.

## Features

- **Dual Translation View**: Compare Psalms side-by-side in KJV and modern WEB translations
- **Smart Search**: Search by Psalm number (1-150) or by text content
- **Version Filtering**: Toggle between viewing both versions, modern only, or KJV only
- **Dark Mode**: Easy-to-use dark mode toggle with persistent preference storage
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Text Highlighting**: Search terms are highlighted in results for easy scanning
- **Real-time Search**: Debounced search with instant results as you type

## Files

- `index.html` - Main HTML structure
- `styles.css` - All styling and theme definitions
- `app.js` - Application logic and interactivity
- `psalms_complete.js` - Complete Psalms data (150 Psalms in both translations)

## Usage

Simply open `index.html` in any modern web browser. No server or build process required.

### Search Options

1. **By Number**: Type a number between 1-150 to view a specific Psalm
   - Example: `23` shows Psalm 23

2. **By Text**: Type any word or phrase to search across all Psalms
   - Example: `shepherd` finds all Psalms containing that word
   - Example: `valleys` finds relevant passages

### Filter Options

- **All Psalms**: View both KJV and modern translations side-by-side
- **Modern Only**: View only the World English Bible translation
- **KJV Only**: View only the King James Version

### Dark Mode

Click the moon/sun icon in the top-right corner to toggle dark mode. Your preference is saved automatically.

## Technical Details

- Pure HTML, CSS, and JavaScript - no dependencies
- Responsive grid layout with CSS Grid
- CSS custom properties for theming
- localStorage for dark mode persistence
- Debounced search for performance

## Browser Compatibility

Works in all modern browsers that support:
- CSS Grid
- CSS Custom Properties
- ES6 JavaScript
- localStorage API

## License

Public domain - free to use, modify, and distribute.
