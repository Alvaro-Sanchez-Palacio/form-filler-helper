# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.0.4] - 2024-12-25

### Added
- **Modern Development Stack**: Updated all dependencies to latest versions
- **ESLint v9 Support**: Migrated to new ESLint configuration format
- **Enhanced Code Quality**: Improved linting rules and error handling
- **Better File Organization**: Moved test files to proper directories

### Fixed
- **Dependency Security**: All packages updated to latest secure versions
- **ESLint Configuration**: Fixed case declaration errors in switch statements
- **Build Process**: Verified compatibility with updated webpack and babel versions
- **Code Standards**: Resolved all linting errors and warnings

### Improved
- **Development Experience**: Modern tooling with latest versions
- **Code Maintainability**: Clean, well-organized codebase
- **Build Performance**: Optimized webpack configuration
- **Repository Structure**: Better file organization and cleanup

### Technical Details
- **Dependencies Updated**: babel-loader, copy-webpack-plugin, css-loader, style-loader, webpack-cli, eslint, jest
- **ESLint Migration**: From .eslintrc.js to eslint.config.js format
- **File Organization**: test-dynamic.csv moved to ../test-data/ folder
- **Build Verification**: All functionality preserved with updated dependencies

## [0.0.3] - 2024-12-19

### Added
- **Smart CSV Generation**: New + button generates CSV templates from any webpage form
- **Random Contact Generation**: New 🎲 button creates random test contacts instantly
- **Intelligent Form Analysis**: Automatically detects form fields, types, and options
- **Comprehensive Test Data**: Generates realistic random data for all field types
- **Option Coverage**: Ensures all select/radio/checkbox options are tested
- **Professional UI Design**: Clean, business-ready interface with solid colors
- **Enhanced Contact Cards**: Dynamic content display with eye icon for details
- **Contact Details Modal**: Full contact information popup with proper spacing
- **Top Alert System**: Compact notification management with close-all functionality

### Fixed
- **CSV Import Validation**: Removed strict column requirements for flexible import
- **Form Field Detection**: Improved checkbox, radio, and dropdown handling
- **Multi-select Clearing**: Fixed multi-select dropdowns to clear previous selections
- **Chrome Extension Messaging**: Enhanced error handling and retry logic
- **Content Security Policy**: Fixed CSP violations with proper event delegation
- **Manifest V3 Compatibility**: Updated deprecated APIs and corrected paths

### Improved
- **Form Filling Accuracy**: Better field matching and value recognition
- **CSV Parser Robustness**: Handles malformed rows and quoted fields gracefully
- **Error Handling**: Comprehensive Chrome API availability checks
- **User Experience**: Professional notifications and feedback
- **Code Quality**: Removed unused functions and cleaned up HTML structure
- **Debug Logging**: Detailed console output for troubleshooting

### Technical Details
- **Field Analysis**: Smart detection of field names, labels, and options
- **Random Data Generation**: Context-aware data based on field names and types
- **CSV Safety**: Proper escaping for commas, quotes, and newlines
- **Contact Management**: Seamless integration with existing contact system
- **Professional Styling**: Business-appropriate color scheme and interactions

## [Unreleased]

### Planned Features
- Form field mapping customization
- Multiple CSV format support
- Form template saving
- Bulk form filling
- Data validation rules
- Export to other formats (JSON, XML)
- Advanced field detection
- Form field highlighting
- Undo/redo functionality
- Keyboard shortcuts for common actions

### Technical Improvements
- TypeScript migration
- Unit test coverage increase
- Integration tests
- End-to-end testing
- Performance optimization
- Accessibility improvements
- Internationalization support
- Dark mode support
- Responsive design improvements

### Browser Support
- Firefox extension version
- Safari extension version
- Edge extension version

## [0.0.2] - 2024-12-19

### Added
- **Flexible CSV Import**: Removed required column validation - now accepts any CSV headers
- **Enhanced Form Field Detection**: Improved field matching for checkboxes, radio buttons, and dropdowns
- **Better Error Handling**: Added comprehensive Chrome API availability checks and error messages
- **Debug Logging**: Added detailed console logging for form filling process troubleshooting

### Fixed
- **CSV Column Count Mismatches**: Improved CSV parser to handle malformed rows gracefully
- **Dropdown Selection**: Fixed select element handling to properly match option values vs text content
- **Checkbox Groups**: Enhanced checkbox group detection and value matching (checked/unchecked, true/false, 1/0, yes/no)
- **Radio Button Groups**: Improved radio button matching by ID, value, and positional selection
- **Field Detection Priority**: Reordered field detection strategies to prioritize group detection over individual element matching
- **Chrome Extension Messaging**: Fixed "Error sending message" issues with better API availability checks

### Improved
- **Form Filling Accuracy**: Now properly handles all form field types with intelligent value matching
- **CSV Data Variety**: Updated test data with more diverse checkbox/radio button patterns
- **User Experience**: Better error messages and success notifications
- **Code Quality**: Enhanced error handling and debugging capabilities

### Technical Details
- **CSV Parser**: Added proper quoted field handling and column count normalization
- **Field Matching**: Enhanced strategies for checkbox, radio, and select element detection
- **Value Matching**: Improved boolean value recognition and option selection logic
- **Event Handling**: Proper change event dispatching for all form field types

## [0.0.1] - 2024-12-19

### Added
- Initial release of Form Filler Helper Extension
- Automated form filling functionality across any website
- Sidebar interface for contact management
- CSV import/export capabilities
- Support for 24+ form fields including:
  - Personal information (name, email, title, etc.)
  - Vehicle information (make, model, type, etc.)
  - Tax information (income, shares, usage)
  - Document information (order numbers, dates, etc.)
- Smart field detection using multiple strategies
- Radio button group handling
- Notification system for user feedback
- Context menu integration
- Keyboard shortcut support
- Chrome extension icon integration
- Professional project structure with proper folder organization
- Webpack build system for development and production
- ESLint configuration for code quality
- Jest testing framework with sample tests
- Comprehensive documentation (API, user guide, development guide)
- Build and packaging scripts
- Git configuration with proper .gitignore

### Features
- **Form Filling**: Automatically fill forms across any website with a single click
- **Data Management**: Import/export contact data via CSV files
- **User Interface**: Clean, accessible sidebar panel for managing contacts
- **Field Detection**: Multiple strategies for finding and filling form fields
- **Radio Buttons**: Proper handling of radio button groups
- **Notifications**: User-friendly popup notifications for all actions
- **Storage**: Local browser storage for contact data persistence
- **Permissions**: Minimal required permissions for security

### Technical Details
- Built with Manifest V3
- Uses Chrome Side Panel API
- Content script injection for form filling
- Background service worker for extension lifecycle
- Local storage for data persistence
- Event delegation for dynamic content
- Comprehensive error handling
- Cross-site compatibility
- Modern build system with Webpack and Babel
- Professional development workflow

### Browser Support
- Chrome 88+ (Manifest V3 support required)
- Chromium-based browsers (Edge, Brave, etc.)

### Security
- Content Security Policy compliance
- No external data transmission
- Local data storage only
- Minimal permission requirements
- Input validation and sanitization

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for details on how to contribute to this project.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

