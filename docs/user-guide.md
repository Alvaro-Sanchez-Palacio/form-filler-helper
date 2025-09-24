# User Guide

## Installation

### From Chrome Web Store (Recommended)

1. Visit the [Chrome Web Store page](https://chrome.google.com/webstore/detail/lsfr-helper-extension/your-extension-id)
2. Click "Add to Chrome"
3. Confirm the installation
4. The extension icon will appear in your browser toolbar

### Manual Installation (Developer Mode)

1. Download the extension ZIP file
2. Extract the ZIP file to a folder
3. Open Chrome and go to `chrome://extensions/`
4. Enable "Developer mode" (toggle in top right)
5. Click "Load unpacked"
6. Select the extracted folder
7. The extension is now installed

## Getting Started

### First Time Setup

1. **Click the Extension Icon**: Click the LS FR Helper icon in your browser toolbar
2. **Import Your Data**: Click "Import CSV" to load your contact information
3. **Start Filling Forms**: Navigate to any website with forms and use the extension

### Understanding the Interface

The extension opens in a sidebar panel with the following sections:

- **Contact List**: Shows all your imported contacts
- **Add Contact**: Button to manually add new contacts
- **Import/Export**: Buttons for CSV file operations
- **Fill Form**: Buttons next to each contact for form filling

## Using the Extension

### Importing Data

#### CSV Format
Your CSV file should have the following headers:

```csv
email,individual-type,title,family-name,first-name,domicile,postal-code,tax-income,usage-name,birth-date,tax-shares,vehicle-type,national-type,vehicle-category,make,model,energy-type,acquisition-type,acquisition-cost,order-number,order-date,battery-value,invoice-date,order-document
```

#### Import Process
1. Click "Import CSV" in the sidebar
2. Select your CSV file
3. The extension will process and import your data
4. You'll see a success notification
5. Your contacts will appear in the list

### Filling Forms

1. **Navigate to a Form**: Go to any website with a form
2. **Open the Extension**: Click the extension icon
3. **Select a Contact**: Click "Fill Form" next to the contact you want to use
4. **Form is Filled**: The extension automatically fills all matching fields
5. **Review and Submit**: Check the filled data and submit the form

### Managing Contacts

#### Adding Contacts Manually
1. Click "Add Contact" in the sidebar
2. Fill in the contact information
3. Click "Save"
4. The contact is added to your list

#### Editing Contacts
1. Click the edit icon (pencil) next to a contact
2. Modify the information
3. Click "Save"
4. Changes are saved

#### Deleting Contacts
1. Click the delete icon (trash) next to a contact
2. Confirm the deletion
3. The contact is removed

### Exporting Data

1. Click "Export CSV" in the sidebar
2. Choose a location to save the file
3. Your data is exported in CSV format

## Supported Form Fields

The extension can fill the following types of form fields:

### Personal Information
- Email addresses
- Names (first name, family name)
- Titles (Mr., Mrs., Dr., etc.)
- Birth dates
- Postal codes
- Domicile information

### Vehicle Information
- Vehicle type
- Make and model
- Energy type
- Acquisition details
- Order information
- Battery information

### Tax Information
- Tax income
- Tax shares
- Usage information

### Document Information
- Order numbers
- Order dates
- Invoice dates
- Order documents

## Field Detection

The extension uses multiple strategies to find form fields:

1. **Field ID**: Matches common ID patterns
2. **Field Name**: Matches common name attributes
3. **Placeholder Text**: Matches placeholder text
4. **Label Text**: Matches associated label text

## Troubleshooting

### Form Not Filling

**Possible Causes:**
- Form fields don't match expected patterns
- Page hasn't fully loaded
- JavaScript errors on the page

**Solutions:**
1. Refresh the page and try again
2. Check if the form fields have standard names/IDs
3. Try filling the form manually to verify it works
4. Check the browser console for error messages

### Import Issues

**CSV Format Problems:**
- Ensure your CSV has the correct headers
- Check for special characters in data
- Verify file encoding (UTF-8 recommended)

**File Size Issues:**
- Large CSV files may take time to process
- Check available browser storage space

### Extension Not Working

**Check These:**
1. Extension is enabled in `chrome://extensions/`
2. You have the necessary permissions
3. Browser is up to date
4. No conflicting extensions

### Data Not Saving

**Possible Causes:**
- Browser storage quota exceeded
- Extension permissions revoked
- Browser data cleared

**Solutions:**
1. Export your data regularly
2. Check extension permissions
3. Clear browser cache (but keep extension data)

## Tips and Best Practices

### Data Management
- **Regular Backups**: Export your data regularly
- **Keep CSV Updated**: Update your CSV file when information changes
- **Organize Contacts**: Use descriptive names for easy identification

### Form Filling
- **Review Before Submit**: Always check filled data before submitting
- **Test on Sample Forms**: Try the extension on test forms first
- **Handle Errors Gracefully**: If filling fails, try manual entry

### Performance
- **Limit Contact Count**: Large contact lists may slow down the extension
- **Close Unused Tabs**: Keep only necessary tabs open
- **Regular Updates**: Keep the extension updated

## Privacy and Security

### Data Storage
- All data is stored locally in your browser
- No data is sent to external servers
- Data persists until you clear browser data

### Permissions
The extension requires these permissions:
- **Active Tab**: To fill forms on the current page
- **Storage**: To save your contact data
- **All Websites**: To work on any website with forms

### Best Practices
- Only import data you trust
- Regularly review your stored data
- Use strong passwords for sensitive forms
- Keep your browser updated

## Support

### Getting Help
1. Check this user guide first
2. Look for error messages in the extension
3. Check the browser console for technical details
4. Contact support with specific error information

### Reporting Issues
When reporting issues, include:
- Browser version
- Extension version
- Steps to reproduce the problem
- Error messages (if any)
- Website URL (if relevant)

### Feature Requests
We welcome feature requests! Please describe:
- What you'd like the extension to do
- Why it would be helpful
- How you envision it working

## Frequently Asked Questions

**Q: Can I use this extension on any website?**
A: Yes, the extension works on any website with forms, as long as the form fields have standard names or IDs.

**Q: Is my data secure?**
A: Yes, all data is stored locally in your browser and never sent to external servers.

**Q: Can I use this with multiple browsers?**
A: Currently, this extension is only available for Chrome. You would need to install it separately in each browser.

**Q: What if a form doesn't fill correctly?**
A: The extension uses multiple strategies to find form fields, but some custom forms may not be compatible. You can always fill those manually.

**Q: Can I edit the CSV file after importing?**
A: Yes, you can export your data, edit the CSV file, and import it again.

**Q: How many contacts can I store?**
A: The limit depends on your browser's storage quota, but typically thousands of contacts are supported.

