# LS FR Helper Extension

A browser extension that opens a sidebar with a list that can be loaded from a CSV file, containing data samples for easy form filling.

## 🎯 Features

- ✅ **Sidebar Interface**: Opens a dedicated sidebar panel
- ✅ **CSV Data Loading**: Load data samples from CSV files
- ✅ **Data Samples**: Pre-loaded data for quick form filling
- ✅ **Easy Access**: Quick access to frequently used data
- ✅ **Form Integration**: Works with web forms for data entry

## 🚀 Installation

1. **Open Chrome Extensions:**
   - Go to `chrome://extensions/`
   - Enable "Developer mode" (top right toggle)

2. **Load the Extension:**
   - Click "Load unpacked"
   - Select this `lsfr-helper-extension` folder
   - The extension will appear in your extensions list

3. **Access the Sidebar:**
   - Click the extension icon in your browser toolbar
   - The sidebar will open on the right side of your browser

## 📖 Usage

### Opening the Sidebar
1. **Click the extension icon** in your browser toolbar
2. **Sidebar opens** on the right side of your browser
3. **Browse the data list** in the sidebar

### Loading CSV Data
1. **Prepare your CSV file** with the required data structure
2. **Use the load functionality** in the sidebar
3. **Data will be displayed** in the sidebar list

### Using Data Samples
1. **Select data** from the sidebar list
2. **Click to use** the selected data
3. **Data will be applied** to the current form (if applicable)

## 🔧 Technical Details

- **Manifest Version**: 3
- **Permissions**: activeTab, storage, sidePanel, contextMenus, commands
- **Host Permissions**: All URLs
- **Content Scripts**: Runs on all websites
- **Background Service Worker**: Handles extension logic
- **Sidebar Panel**: Dedicated UI panel

## 📁 File Structure

```
lsfr-helper-extension/
├── manifest.json          # Extension configuration
├── background.js          # Service worker
├── sidebar.html           # Sidebar UI
├── sidebar.css            # Sidebar styling
├── sidebar.js             # Sidebar functionality
├── sidebar-content.js     # Content script
├── test-page.html         # Test page
├── icon16.png            # Extension icon (16x16)
├── icon48.png            # Extension icon (48x48)
├── icon128.png           # Extension icon (128x128)
└── README.md             # This file
```

## 🧪 Testing

Test the extension with the included test page:
- Test page: `test-page.html` (open in browser)

## 📝 CSV Data Format

The extension expects CSV files with specific structure for data samples. Refer to the sidebar interface for the exact format requirements.

## 🐛 Troubleshooting

- **Sidebar not opening?** Check if the extension is properly loaded
- **CSV not loading?** Verify the CSV format matches the expected structure
- **Data not applying?** Ensure the target form has compatible field names

## 🔗 Integration

This extension works alongside the Copy & Paste Helper extension for comprehensive form data management.
