# Development Guide

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Chrome browser
- Git

### Initial Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/lsfr-helper-extension.git
   cd lsfr-helper-extension
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development mode:
   ```bash
   npm run dev
   ```

4. Load the extension in Chrome:
   - Go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked" and select the `dist` folder

## Development Workflow

### File Structure

```
src/
├── background/          # Service worker
│   └── background.js   # Extension lifecycle, icon clicks, context menus
├── content/            # Content scripts
│   └── sidebar-content.js  # Form filling logic
└── sidebar/            # Sidebar panel
    ├── sidebar.html    # HTML structure
    ├── sidebar.js      # UI logic, data management
    └── sidebar.css     # Styling
```

### Code Organization

#### Background Script (`src/background/background.js`)
- Handles extension icon clicks
- Manages context menus
- Handles keyboard shortcuts
- Extension lifecycle events

#### Content Script (`src/content/sidebar-content.js`)
- Injected into web pages
- Form field detection and filling
- Communication with sidebar

#### Sidebar Script (`src/sidebar/sidebar.js`)
- User interface logic
- Data management (CRUD operations)
- CSV import/export
- Notification system

### Development Commands

```bash
# Development with file watching
npm run dev

# Production build
npm run build

# Run tests
npm test

# Run tests in watch mode
npm run test -- --watch

# Lint code
npm run lint

# Fix linting issues
npm run lint -- --fix

# Create distribution package
npm run package
```

### Testing

#### Unit Tests
- Located in `tests/unit/`
- Test individual functions and classes
- Use Jest framework

#### Integration Tests
- Located in `tests/integration/`
- Test component interactions
- Mock Chrome APIs

#### End-to-End Tests
- Located in `tests/e2e/`
- Test complete user workflows
- Use Puppeteer or similar

### Code Style

- Use ESLint configuration in `.eslintrc.js`
- Follow JavaScript ES6+ standards
- Use meaningful variable and function names
- Add JSDoc comments for public APIs
- Keep functions small and focused

### Chrome Extension APIs

#### Storage
```javascript
// Save data
chrome.storage.local.set({ emails: emailList });

// Load data
chrome.storage.local.get(['emails'], (result) => {
  console.log(result.emails);
});
```

#### Messaging
```javascript
// Send message
chrome.runtime.sendMessage({ action: 'fillForm', data: emailData });

// Listen for messages
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'fillForm') {
    // Handle message
  }
});
```

#### Side Panel
```javascript
// Open side panel
chrome.sidePanel.open({ tabId: tab.id });
```

### Debugging

#### Chrome DevTools
- Background script: Go to `chrome://extensions/` → Click "service worker"
- Content script: Use page DevTools
- Sidebar: Right-click in sidebar → "Inspect"

#### Console Logging
```javascript
// Use structured logging
console.log('🔍 Debug info:', { data, context });
console.error('❌ Error:', error);
console.warn('⚠️ Warning:', warning);
```

#### Common Issues

1. **CSP Violations**: Avoid inline event handlers, use event delegation
2. **Permission Errors**: Check manifest.json permissions
3. **Storage Issues**: Verify storage permissions and quota
4. **Message Passing**: Ensure proper message structure

### Building and Deployment

#### Development Build
```bash
npm run dev
```
- Includes source maps
- File watching enabled
- Unminified code

#### Production Build
```bash
npm run build
```
- Minified code
- Optimized assets
- No source maps

#### Packaging
```bash
npm run package
```
- Creates ZIP file for Chrome Web Store
- Includes all necessary files
- Versioned filename

### Version Management

1. Update version in `package.json`
2. Update version in `manifest.json`
3. Create git tag: `git tag v1.0.0`
4. Push tag: `git push origin v1.0.0`
5. Create GitHub release

### Performance Considerations

- Minimize content script injection
- Use efficient DOM queries
- Implement proper error handling
- Optimize storage operations
- Use event delegation for dynamic content

### Security Best Practices

- Validate all user input
- Sanitize CSV data
- Use Content Security Policy
- Minimize permissions
- Regular dependency updates

### Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/name`
3. Make changes and add tests
4. Run test suite: `npm test`
5. Run linting: `npm run lint`
6. Commit changes: `git commit -m 'Add feature'`
7. Push branch: `git push origin feature/name`
8. Create pull request

### Release Process

1. Update version numbers
2. Update CHANGELOG.md
3. Run full test suite
4. Build production version
5. Create git tag
6. Push to repository
7. Create GitHub release
8. Upload to Chrome Web Store

