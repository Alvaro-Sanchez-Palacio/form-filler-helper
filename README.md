# Form Filler Helper

A Chrome extension that provides automated form filling functionality to help users quickly populate web forms with their stored personal and contact information.

**Version 0.0.2** - Enhanced Form Filling

## Features

- **Automated Form Filling**: Fill forms across any website with a single click
- **CSV Import/Export**: Import contact data from CSV files or export existing data
- **Sidebar Interface**: Clean, accessible sidebar for managing contacts
- **Smart Field Detection**: Automatically detects form fields using multiple strategies
- **Radio Button Support**: Properly handles radio button groups
- **Notification System**: User-friendly notifications for all actions

## Installation

### Development Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/form-filler-helper.git
   cd form-filler-helper
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Build the extension:
   ```bash
   npm run build
   ```

4. Load the extension in Chrome:
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked" and select the `dist` folder

### Production Installation

1. Download the latest release from the [Releases page](https://github.com/yourusername/form-filler-helper/releases)
2. Extract the ZIP file
3. Follow the same loading steps as development setup

## Usage

1. **Open the Extension**: Click the extension icon in your browser toolbar
2. **Import Data**: Use the "Import CSV" button to load your contact data
3. **Fill Forms**: Navigate to any website with forms and click "Fill Form" next to a contact
4. **Manage Contacts**: Add, edit, or delete contacts using the sidebar interface

## CSV Format

The extension supports CSV files with the following headers:

```csv
email,individual-type,title,family-name,first-name,domicile,postal-code,tax-income,usage-name,birth-date,tax-shares,vehicle-type,national-type,vehicle-category,make,model,energy-type,acquisition-type,acquisition-cost,order-number,order-date,battery-value,invoice-date,order-document
```

## Development

### Project Structure

```
src/
├── background/     # Service worker logic
├── content/        # Content script injection
└── sidebar/        # Sidebar panel UI

assets/
└── icons/          # Extension icons

tests/
├── unit/           # Unit tests
├── integration/    # Integration tests
└── e2e/            # End-to-end tests
```

### Available Scripts

- `npm run dev` - Start development mode with file watching
- `npm run build` - Build for production
- `npm run test` - Run tests
- `npm run lint` - Run ESLint
- `npm run package` - Create distribution ZIP

### Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test -- --watch

# Run tests with coverage
npm run test -- --coverage
```

## Permissions

This extension requires the following permissions:

- **activeTab**: Access the current tab to fill forms
- **storage**: Store user data locally
- **sidePanel**: Display the sidebar interface
- **contextMenus**: Add right-click context menu options
- **commands**: Support keyboard shortcuts
- **host_permissions**: Access all websites to fill forms

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes and add tests
4. Run the test suite: `npm test`
5. Commit your changes: `git commit -am 'Add feature'`
6. Push to the branch: `git push origin feature-name`
7. Submit a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

If you encounter any issues or have questions:

1. Check the [Issues page](https://github.com/yourusername/form-filler-helper/issues)
2. Create a new issue with detailed information
3. Include browser version, extension version, and steps to reproduce

## Changelog

### Version 0.0.2 (Enhanced Form Filling)
- **Flexible CSV Import**: Removed required column validation - accepts any CSV headers
- **Enhanced Form Field Detection**: Improved checkbox, radio button, and dropdown handling
- **Better Error Handling**: Comprehensive Chrome API checks and user-friendly error messages
- **Fixed Form Filling Issues**: Proper handling of all form field types with intelligent value matching
- **Improved CSV Parser**: Handles malformed rows and quoted fields gracefully
- **Debug Logging**: Detailed console logging for troubleshooting

### Version 0.0.1 (Initial Release)
- Initial release of Form Filler Helper Extension
- Automated form filling functionality across any website
- Sidebar interface for contact management
- CSV import/export capabilities
- Support for 24+ form fields
- Smart field detection using multiple strategies
- Radio button group handling
- Notification system for user feedback
- Context menu integration
- Keyboard shortcut support
- Professional project structure with modern build system
- Comprehensive documentation and testing framework

See [CHANGELOG.md](CHANGELOG.md) for detailed version history.