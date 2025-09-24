# API Documentation

## Background Script (`src/background/background.js`)

### Functions

#### `chrome.action.onClicked.addListener(callback)`
Handles extension icon clicks to open the sidebar.

**Parameters:**
- `callback(tab)` - Function called when icon is clicked
  - `tab` - Chrome tab object

#### `chrome.contextMenus.create(options)`
Creates context menu items for right-click functionality.

**Parameters:**
- `options` - Object containing menu item configuration

#### `chrome.commands.onCommand.addListener(callback)`
Handles keyboard shortcuts.

**Parameters:**
- `callback(command)` - Function called when shortcut is used
  - `command` - String identifier for the command

## Content Script (`src/content/sidebar-content.js`)

### Functions

#### `fillFormWithData(emailData)`
Fills form fields on the current page with provided data.

**Parameters:**
- `emailData` - Object containing form field data

**Returns:**
- `Object` - Result object with success status and field counts

**Example:**
```javascript
const result = fillFormWithData({
  email: 'user@example.com',
  'first-name': 'John',
  'family-name': 'Doe'
});
```

#### `highlightField(field)`
Highlights a form field to show it was filled.

**Parameters:**
- `field` - DOM element to highlight

## Sidebar Script (`src/sidebar/sidebar.js`)

### Classes

#### `NotificationSystem`
Manages popup notifications in the sidebar.

**Methods:**

##### `NotificationSystem.show(message, type, title)`
Displays a notification.

**Parameters:**
- `message` - String message to display
- `type` - String type ('success', 'error', 'warning', 'info')
- `title` - Optional string title

**Example:**
```javascript
NotificationSystem.show('Form filled successfully!', 'success');
```

##### `NotificationSystem.close(closeButton)`
Closes a notification.

**Parameters:**
- `closeButton` - DOM element of the close button

### Functions

#### `loadEmails()`
Loads emails from Chrome storage and displays them in the sidebar.

#### `saveEmails()`
Saves emails to Chrome storage.

#### `addEmail()`
Adds a new email to the list.

#### `editEmail(id)`
Edits an existing email.

#### `deleteEmail(id)`
Deletes an email from the list.

#### `importFromCsv()`
Imports emails from a CSV file.

#### `exportToCsv()`
Exports emails to a CSV file.

#### `fillFormWithEmail(emailData)`
Sends email data to the content script for form filling.

**Parameters:**
- `emailData` - Object containing email and form data

## Chrome Storage API

### Methods

#### `chrome.storage.local.get(keys, callback)`
Retrieves data from local storage.

**Parameters:**
- `keys` - String, array of strings, or object with default values
- `callback` - Function called with retrieved data

#### `chrome.storage.local.set(items, callback)`
Stores data in local storage.

**Parameters:**
- `items` - Object containing data to store
- `callback` - Optional function called when complete

#### `chrome.storage.local.remove(keys, callback)`
Removes data from local storage.

**Parameters:**
- `keys` - String or array of strings to remove
- `callback` - Optional function called when complete

## Chrome Runtime API

### Methods

#### `chrome.runtime.sendMessage(message, callback)`
Sends a message to other parts of the extension.

**Parameters:**
- `message` - Object containing the message data
- `callback` - Optional function called with response

#### `chrome.runtime.onMessage.addListener(callback)`
Listens for messages from other parts of the extension.

**Parameters:**
- `callback` - Function called when message is received

## Chrome Side Panel API

### Methods

#### `chrome.sidePanel.open(options)`
Opens the side panel.

**Parameters:**
- `options` - Object with `tabId` property

## Data Structures

### Email Data Object
```javascript
{
  id: 'unique-id',
  email: 'user@example.com',
  'individual-type': 'individual',
  title: 'Mr.',
  'family-name': 'Doe',
  'first-name': 'John',
  domicile: 'France',
  'postal-code': '75001',
  'tax-income': '50000',
  'usage-name': 'Personal',
  'birth-date': '1990-01-01',
  'tax-shares': '1',
  'vehicle-type': 'car',
  'national-type': 'national',
  'vehicle-category': 'passenger',
  make: 'Toyota',
  model: 'Camry',
  'energy-type': 'gasoline',
  'acquisition-type': 'purchase',
  'acquisition-cost': '25000',
  'order-number': 'ORD-001',
  'order-date': '2023-01-01',
  'battery-value': '0',
  'invoice-date': '2023-01-01',
  'order-document': 'invoice.pdf'
}
```

### Form Fill Result Object
```javascript
{
  success: true,
  fieldsFound: 10,
  fieldsFilled: 8,
  message: 'Form filled successfully'
}
```

