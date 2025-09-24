# Form Filler Helper

A Chrome extension that provides automated form filling functionality to help users quickly populate web forms with their stored personal and contact information.

**Version 0.0.4** - Clean Codebase & Modern Development Stack

## Features

- **Smart CSV Generation**: Generate CSV templates from any webpage form with the + button
- **Random Contact Generation**: Create instant test contacts with the 🎲 button
- **Automated Form Filling**: Fill forms across any website with a single click
- **Intelligent Form Analysis**: Automatically detects form fields, types, and all options
- **Comprehensive Test Data**: Generates realistic random data for all field types
- **CSV Import/Export**: Import contact data from CSV files or export existing data
- **Professional UI**: Clean, business-ready interface with solid colors
- **Enhanced Contact Cards**: Dynamic content display with eye icon for full details
- **Smart Field Detection**: Advanced field matching for checkboxes, radios, and dropdowns
- **Notification Management**: Professional notification system with close-all functionality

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

### Quick Start
1. **Open the Extension**: Click the extension icon in your browser toolbar
2. **Generate Test Data**: 
   - Click **+** to generate CSV template from current form
   - Click **🎲** to create random test contacts instantly
3. **Fill Forms**: Click any contact to automatically fill the form
4. **Import/Export**: Use **📁** to import CSV or **💾** to export data

### Smart CSV Generation
- **+ Button**: Analyzes any webpage form and generates a CSV template
- **Automatic Detection**: Finds all form fields, types, and available options
- **Realistic Data**: Creates sample data appropriate for each field type
- **Complete Coverage**: Ensures all select/radio/checkbox options are tested

### Random Contact Generation
- **🎲 Button**: Creates random test contacts directly in the sidebar
- **Instant Population**: No file download required - contacts appear immediately
- **Smart Data**: Context-aware random data based on field names and types
- **Ready to Use**: Generated contacts can immediately fill forms

### Traditional Workflow
1. **Import Data**: Use the "Import CSV" button to load your contact data
2. **Fill Forms**: Navigate to any website with forms and click on a contact
3. **View Details**: Click the eye icon (👁️) to see full contact information
4. **Manage Contacts**: Export data or generate new test contacts as needed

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

### Version 0.0.4 (Clean Codebase & Modern Development Stack)
- **Modern Development Stack**: Updated all dependencies to latest versions
- **ESLint v9 Support**: Migrated to new ESLint configuration format
- **Enhanced Code Quality**: Improved linting rules and error handling
- **Better File Organization**: Moved test files to proper directories
- **Dependency Security**: All packages updated to latest secure versions
- **Build Process**: Verified compatibility with updated webpack and babel versions
- **Code Standards**: Resolved all linting errors and warnings

### Version 0.0.3 (Smart CSV Generation & Random Testing)
- **Smart CSV Generation**: New + button generates CSV templates from any webpage form
- **Random Contact Generation**: New 🎲 button creates random test contacts instantly
- **Intelligent Form Analysis**: Automatically detects form fields, types, and all options
- **Comprehensive Test Data**: Generates realistic random data for all field types
- **Professional UI Design**: Clean, business-ready interface with solid colors
- **Enhanced Contact Cards**: Dynamic content display with eye icon for details
- **Top Alert System**: Compact notification management with close-all functionality
- **Improved Form Filling**: Better field matching and multi-select clearing
- **Code Cleanup**: Removed unused functions and cleaned up HTML structure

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