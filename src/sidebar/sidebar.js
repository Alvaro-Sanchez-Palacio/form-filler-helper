// Notification System
class NotificationSystem {
    static show(message, type = 'info', title = null) {
        const container = document.getElementById('notification-container');
        if (!container) return;

        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        
        const titleText = title || this.getDefaultTitle(type);
        notification.innerHTML = `
            <div class="notification-header">
                <h4 class="notification-title">${titleText}</h4>
                <button class="notification-close" data-notification-id="${notification.id}">&times;</button>
            </div>
            <p class="notification-message">${message}</p>
        `;

        container.appendChild(notification);
        
        // Show top alert if there are multiple notifications
        this.updateTopAlert();

        // Auto-close after 5 seconds
        setTimeout(() => {
            const closeButton = notification.querySelector('.notification-close');
            if (closeButton) {
                this.close(closeButton);
            }
        }, 5000);
    }

    static close(closeButton) {
        const notification = closeButton.closest('.notification');
        if (notification) {
            notification.classList.add('closing');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
                // Update top alert after closing
                this.updateTopAlert();
            }, 300);
        }
    }

    static closeAll() {
        const container = document.getElementById('notification-container');
        if (!container) return;

        const notifications = container.querySelectorAll('.notification');
        notifications.forEach(notification => {
            notification.classList.add('closing');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        });

        // Hide top alert after closing all
        this.hideTopAlert();
    }

    static updateTopAlert() {
        const container = document.getElementById('notification-container');
        const topAlert = document.getElementById('top-alert');
        
        if (!container || !topAlert) return;

        const notifications = container.querySelectorAll('.notification:not(.closing)');
        
        if (notifications.length > 1) {
            this.showTopAlert();
        } else {
            this.hideTopAlert();
        }
    }

    static showTopAlert() {
        const topAlert = document.getElementById('top-alert');
        const container = document.getElementById('notification-container');
        
        if (topAlert) {
            topAlert.classList.remove('hidden');
            topAlert.classList.add('show');
        }
        
        if (container) {
            container.classList.add('with-top-alert');
        }
    }

    static hideTopAlert() {
        const topAlert = document.getElementById('top-alert');
        const container = document.getElementById('notification-container');
        
        if (topAlert) {
            topAlert.classList.remove('show');
            topAlert.classList.add('hidden');
        }
        
        if (container) {
            container.classList.remove('with-top-alert');
        }
    }

    static getDefaultTitle(type) {
        switch (type) {
        case 'success': return 'Success';
        case 'error': return 'Error';
        case 'warning': return 'Warning';
        default: return 'Information';
        }
    }
}

// Form Data Sidebar JavaScript
class FormDataSidebar {
    constructor() {
        this.contacts = [];
        this.currentEditId = null;
        this.init();
    }

    init() {
        this.loadContacts();
        this.setupEventListeners();
        this.renderContactList();
    }

    setupEventListeners() {
        // Add contact button
        document.getElementById('add-contact-btn').addEventListener('click', () => {
            this.showContactModal();
        });

        // Import CSV button
        document.getElementById('import-csv-btn').addEventListener('click', () => {
            this.showCsvImportModal();
        });

        // Export CSV button
        document.getElementById('export-csv-btn').addEventListener('click', () => {
            this.exportToCsv();
        });

        // Search input
        document.getElementById('search-input').addEventListener('input', (e) => {
            this.filterContacts(e.target.value);
        });

        // Modal close buttons
        document.getElementById('close-modal').addEventListener('click', () => {
            this.hideContactModal();
        });

        document.getElementById('close-csv-modal').addEventListener('click', () => {
            this.hideCsvImportModal();
        });

        document.getElementById('cancel-contact').addEventListener('click', () => {
            this.hideContactModal();
        });

        // Contact form submission
        document.getElementById('contact-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveContact();
        });

        // CSV file handling
        this.setupCsvFileHandling();
        
        // Contact details modal event listeners
        document.getElementById('close-contact-details').addEventListener('click', () => {
            this.hideContactDetailsModal();
        });
        
        document.getElementById('close-contact-details-btn').addEventListener('click', () => {
            this.hideContactDetailsModal();
        });
        
        // Notification close button event delegation
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('notification-close')) {
                NotificationSystem.close(e.target);
            }
        });

        // Close all notifications button
        document.getElementById('close-all-notifications').addEventListener('click', () => {
            NotificationSystem.closeAll();
        });

        // Process CSV button
        document.getElementById('process-csv-btn').addEventListener('click', () => {
            this.processCsvImport();
        });

        // Close modals when clicking outside
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.hideContactModal();
                this.hideCsvImportModal();
                this.hideContactDetailsModal();
            }
        });

        // Handle contact item clicks using event delegation
        document.getElementById('contact-list').addEventListener('click', (e) => {
            // Check if eye icon was clicked
            if (e.target.closest('.eye-icon-btn')) {
                e.stopPropagation(); // Prevent triggering the contact item click
                const contactId = parseFloat(e.target.closest('.eye-icon-btn').dataset.contactId);
                this.showContactDetailsModal(contactId);
                return;
            }
            
            // Handle regular contact item clicks
            const contactItem = e.target.closest('.contact-item.clickable');
            if (contactItem) {
                const contactId = parseFloat(contactItem.dataset.contactId);
                this.fillFormWithContact(contactId);
            }
        });
    }

    setupCsvFileHandling() {
        const dropZone = document.getElementById('csv-drop-zone');
        const fileInput = document.getElementById('csv-file-input');

        // Click to browse
        dropZone.addEventListener('click', () => {
            fileInput.click();
        });

        // File input change
        fileInput.addEventListener('change', (e) => {
            this.handleCsvFile(e.target.files[0]);
        });

        // Drag and drop
        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.style.borderColor = 'var(--primary-color)';
            dropZone.style.background = 'rgba(37, 99, 235, 0.1)';
        });

        dropZone.addEventListener('dragleave', (e) => {
            e.preventDefault();
            dropZone.style.borderColor = 'var(--gray-300)';
            dropZone.style.background = 'var(--gray-50)';
        });

        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.style.borderColor = 'var(--gray-300)';
            dropZone.style.background = 'var(--gray-50)';
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                this.handleCsvFile(files[0]);
            }
        });
    }

    handleCsvFile(file) {
        if (!file) return;

        // Check if it's a CSV file
        const isCsv = file.type === 'text/csv' || 
                     file.type === 'application/csv' ||
                     file.name.toLowerCase().endsWith('.csv');

        if (!isCsv) {
            NotificationSystem.show('Please select a CSV file.', 'warning');
            return;
        }

        // Update UI to show selected file
        const dropZone = document.getElementById('csv-drop-zone');
        dropZone.innerHTML = `
            <div class="upload-icon">✅</div>
            <p>Selected: ${file.name}</p>
        `;

        // Store file for processing
        this.selectedCsvFile = file;
    }

    async processCsvImport() {
        if (!this.selectedCsvFile) {
            NotificationSystem.show('Please select a CSV file first.', 'warning');
            return;
        }

        const replaceExisting = document.getElementById('replace-existing').checked;
        const skipDuplicates = document.getElementById('skip-duplicates').checked;

        try {
            const text = await this.selectedCsvFile.text();
            const lines = text.split('\n').filter(line => line.trim());
            
            if (lines.length < 2) {
                NotificationSystem.show('CSV file must have at least a header row and one data row.', 'error');
                return;
            }

            // Simple CSV parser that handles quoted fields
            const parseCSVLine = (line) => {
                const result = [];
                let current = '';
                let inQuotes = false;
                
                for (let i = 0; i < line.length; i++) {
                    const char = line[i];
                    if (char === '"') {
                        inQuotes = !inQuotes;
                    } else if (char === ',' && !inQuotes) {
                        result.push(current.trim());
                        current = '';
                    } else {
                        current += char;
                    }
                }
                result.push(current.trim());
                return result;
            };

            const headers = parseCSVLine(lines[0]).map(h => h.replace(/^"|"$/g, '').trim().toLowerCase());

            const newEmails = [];
            const errors = [];

            for (let i = 1; i < lines.length; i++) {
                try {
                    const values = parseCSVLine(lines[i]).map(v => v.replace(/^"|"$/g, '').trim());
                    
                    // Pad or truncate values to match header count
                    const paddedValues = [...values];
                    while (paddedValues.length < headers.length) {
                        paddedValues.push('');
                    }
                    if (paddedValues.length > headers.length) {
                        paddedValues.splice(headers.length);
                    }

                    const emailData = {};
                    headers.forEach((header, index) => {
                        emailData[header] = paddedValues[index] || '';
                    });

                    // No hard validation: accept arbitrary CSV shapes

                    // Check for duplicates if skipDuplicates is enabled
                    if (skipDuplicates && this.contacts.some(c => c.address === emailData.email)) {
                        continue;
                    }

                    // Create dynamic contact object with all CSV data
                    const contact = {
                        id: Date.now() + Math.random(),
                        // Store all CSV data dynamically
                        data: emailData,
                        // Keep essential fields for display and compatibility
                        address: emailData.email || emailData.address || '',
                        familyName: emailData['family-name'] || emailData['family_name'] || emailData.lastname || emailData['last-name'] || '',
                        firstName: emailData['first-name'] || emailData['first_name'] || emailData.firstname || '',
                        category: 'personal', // Default category
                        // Store CSV headers for dynamic form filling
                        csvHeaders: headers
                    };
                    
                    newEmails.push(contact);
                } catch (error) {
                    errors.push(`Row ${i + 1}: ${error.message}`);
                }
            }

            if (errors.length > 0) {
                console.warn('CSV import errors:', errors);
            }

            if (replaceExisting) {
                this.contacts = newEmails;
            } else {
                this.contacts = [...this.contacts, ...newEmails];
            }

            await this.saveContacts();
            this.renderContactList();
            this.hideCsvImportModal();

            // Show success notification
            const message = `Successfully imported ${newEmails.length} contacts${errors.length > 0 ? ` (${errors.length} errors)` : ''}`;
            NotificationSystem.show(message, 'success');

        } catch (error) {
            console.error('CSV import error:', error);
            NotificationSystem.show('Error importing CSV file: ' + error.message, 'error');
        }
    }

    exportToCsv() {
        if (this.contacts.length === 0) {
            NotificationSystem.show('No contacts to export.', 'warning');
            return;
        }

        // Use dynamic headers from the first contact, or fallback to default
        const firstContact = this.contacts[0];
        const headers = firstContact && firstContact.csvHeaders ? 
            firstContact.csvHeaders : 
            ['email', 'family-name', 'first-name'];
            
        const csvContent = [
            headers.join(','),
            ...this.contacts.map(contact => {
                if (contact.data && contact.csvHeaders) {
                    // Use dynamic data structure
                    return headers.map(header => contact.data[header] || '').join(',');
                } else {
                    // Fallback for old format contacts
                    return [
                        contact.address || '',
                        contact.familyName || '',
                        contact.firstName || ''
                    ].join(',');
                }
            })
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `contacts-export-${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    showContactModal(contact = null) {
        this.currentEditId = contact ? contact.id : null;
        const modal = document.getElementById('contact-modal');
        const title = document.getElementById('modal-title');
        
        if (contact) {
            title.textContent = 'Edit Contact';
            const contactAddressField = document.getElementById('contact-address');
            const familyNameField = document.getElementById('family-name');
            const firstNameField = document.getElementById('first-name');
            const usageNameField = document.getElementById('usage-name');
            const birthDateField = document.getElementById('birth-date');
            const postalCodeField = document.getElementById('postal-code');
            const taxIncomeField = document.getElementById('tax-income');
            const taxSharesField = document.getElementById('tax-shares');
            const categoryField = document.getElementById('category');
            
            if (contactAddressField) contactAddressField.value = contact.address;
            if (familyNameField) familyNameField.value = contact.familyName;
            if (firstNameField) firstNameField.value = contact.firstName;
            if (usageNameField) usageNameField.value = contact.usageName;
            if (birthDateField) birthDateField.value = contact.birthDate;
            if (postalCodeField) postalCodeField.value = contact.postalCode;
            if (taxIncomeField) taxIncomeField.value = contact.taxIncome;
            if (taxSharesField) taxSharesField.value = contact.taxShares;
            if (categoryField) categoryField.value = contact.category;
        } else {
            title.textContent = 'Add Contact';
            const contactForm = document.getElementById('contact-form');
            if (contactForm) {
                contactForm.reset();
            }
        }
        
        modal.classList.add('show');
    }

    hideContactModal() {
        document.getElementById('contact-modal').classList.remove('show');
        this.currentEditId = null;
    }

    showCsvImportModal() {
        const csvModal = document.getElementById('csv-import-modal');
        if (csvModal) {
            csvModal.classList.add('show');
        }
        // Reset file input
        const csvFileInput = document.getElementById('csv-file-input');
        if (csvFileInput) {
            csvFileInput.value = '';
        }
        const csvDropZone = document.getElementById('csv-drop-zone');
        if (csvDropZone) {
            csvDropZone.innerHTML = `
                <div class="upload-icon">📄</div>
                <p>Drop CSV file here or click to browse</p>
            `;
        }
        this.selectedCsvFile = null;
    }

    hideCsvImportModal() {
        const csvModal = document.getElementById('csv-import-modal');
        if (csvModal) {
            csvModal.classList.remove('show');
        }
    }

    saveContact() {
        const contactAddressField = document.getElementById('contact-address');
        const familyNameField = document.getElementById('family-name');
        const firstNameField = document.getElementById('first-name');
        const usageNameField = document.getElementById('usage-name');
        const birthDateField = document.getElementById('birth-date');
        const postalCodeField = document.getElementById('postal-code');
        const taxIncomeField = document.getElementById('tax-income');
        const taxSharesField = document.getElementById('tax-shares');
        const categoryField = document.getElementById('category');
        
        const formData = {
            address: contactAddressField ? contactAddressField.value : '',
            familyName: familyNameField ? familyNameField.value : '',
            firstName: firstNameField ? firstNameField.value : '',
            usageName: usageNameField ? usageNameField.value : '',
            birthDate: birthDateField ? birthDateField.value : '',
            postalCode: postalCodeField ? postalCodeField.value : '',
            taxIncome: taxIncomeField ? taxIncomeField.value : '',
            taxShares: taxSharesField ? taxSharesField.value : '',
            category: categoryField ? categoryField.value : ''
        };

        if (this.currentEditId) {
            // Edit existing contact
            const index = this.contacts.findIndex(c => c.id === this.currentEditId);
            if (index !== -1) {
                this.contacts[index] = { ...this.contacts[index], ...formData };
            }
        } else {
            // Add new contact
            this.contacts.push({
                id: Date.now() + Math.random(),
                ...formData
            });
        }

        this.saveContacts();
        this.renderContactList();
        this.hideContactModal();
    }

    deleteContact(id) {
        if (confirm('Are you sure you want to delete this contact?')) {
            this.contacts = this.contacts.filter(c => c.id !== id);
            this.saveContacts();
            this.renderContactList();
        }
    }

    fillFormWithContact(contactId) {
        const contact = this.contacts.find(c => c.id === contactId);
        if (!contact) {
            console.error('Contact not found with ID:', contactId);
            return;
        }

        console.log('📤 Sending contact data to content script:', contact);
        console.log('📤 Contact structure:', {
            hasData: !!contact.data,
            hasCsvHeaders: !!contact.csvHeaders,
            csvHeaders: contact.csvHeaders,
            dataKeys: contact.data ? Object.keys(contact.data) : 'no data object'
        });

        // Send message to content script to fill the form
        if (typeof chrome === 'undefined' || !chrome.tabs) {
            console.error('❌ Chrome APIs not available');
            NotificationSystem.show('Chrome extension APIs not available.', 'error');
            return;
        }

        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            if (chrome.runtime.lastError) {
                console.error('❌ Error querying tabs:', chrome.runtime.lastError);
                NotificationSystem.show('Error accessing browser tabs.', 'error');
                return;
            }

            if (tabs && tabs[0]) {
                console.log('📤 Sending message to tab:', tabs[0].id, tabs[0].url);
                
                // Try to send message with retry logic
                const sendMessageWithRetry = (retryCount = 0) => {
                    chrome.tabs.sendMessage(tabs[0].id, {
                        action: 'fillForm',
                        data: contact
                    }, (response) => {
                        if (chrome.runtime.lastError) {
                            const error = chrome.runtime.lastError;
                            console.error('❌ Error sending message:', error.message || error);
                            console.error('❌ Full error details:', JSON.stringify(error, null, 2));
                            
                            // If it's a connection error and we haven't retried too many times
                            if (error.message && error.message.includes('Could not establish connection') && retryCount < 2) {
                                console.log(`🔄 Retrying message send (attempt ${retryCount + 1}/3)...`);
                                setTimeout(() => sendMessageWithRetry(retryCount + 1), 500);
                                return;
                            }
                            
                            // Provide helpful error message for connection issues
                            console.error('❌ Cannot establish connection to content script');
                            if (tabs[0].url.startsWith('chrome://') || tabs[0].url.startsWith('chrome-extension://') || tabs[0].url.startsWith('moz-extension://')) {
                                NotificationSystem.show('Cannot access this page. Make sure you are on a regular webpage (not chrome:// or extension pages).', 'error');
                            } else {
                                NotificationSystem.show('Content script not loaded. Try refreshing the page and try again.', 'error');
                            }
                        } else if (response && response.success) {
                            console.log(`✅ Form filled successfully: ${response.fieldsFilled} fields filled`);
                            if (response.fieldsFilled === 0) {
                                NotificationSystem.show('No form fields were found to fill. Check the console for details.', 'warning');
                            } else {
                                NotificationSystem.show(`Form filled successfully! ${response.fieldsFilled} fields were filled.`, 'success');
                            }
                        } else {
                            console.log('⚠️ Form filling response:', response);
                            NotificationSystem.show('Form filling completed, but some fields may not have been found.', 'warning');
                        }
                    });
                };
                
                sendMessageWithRetry();
            } else {
                console.error('❌ No active tab found');
                NotificationSystem.show('No active tab found.', 'error');
            }
        });
    }

    filterContacts(searchTerm) {
        const filtered = this.contacts.filter(contact => 
            contact.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
            contact.familyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            contact.firstName.toLowerCase().includes(searchTerm.toLowerCase())
        );
        this.renderContactList(filtered);
    }

    renderContactList(contactsToRender = null) {
        const contactList = document.getElementById('contact-list');
        const contacts = contactsToRender || this.contacts;

        if (contacts.length === 0) {
            contactList.innerHTML = `
                <div style="text-align: center; padding: 2rem; color: var(--gray-500);">
                    <p>No contacts found</p>
                    <p style="font-size: 0.875rem; margin-top: 0.5rem;">Add a contact or import from CSV</p>
                </div>
            `;
        } else {
            contactList.innerHTML = contacts.map(contact => {
                // Create a preview of key fields to help distinguish records
                const previewFields = [];
                
                // Get the actual CSV data from the contact object
                const csvData = contact.data || {};
                
                // Get all non-empty fields from the CSV data
                const allFields = Object.entries(csvData).filter(([key, value]) => 
                    value && value.toString().trim()
                );
                
                // Priority fields to show first (with icons)
                const priorityFields = {
                    'email': '📧',
                    'e-mail': '📧',
                    'mail': '📧',
                    'phone': '📞',
                    'telephone': '📞',
                    'mobile': '📞',
                    'cell': '📞',
                    'name': '👤',
                    'firstname': '👤',
                    'first-name': '👤',
                    'familyname': '👤',
                    'family-name': '👤',
                    'lastname': '👤',
                    'last-name': '👤',
                    'username': '👤',
                    'user': '👤'
                };
                
                // Add priority fields first
                for (const [key, value] of allFields) {
                    const lowerKey = key.toLowerCase();
                    if (priorityFields[lowerKey] && previewFields.length < 4) {
                        previewFields.push(`${priorityFields[lowerKey]} ${value}`);
                    }
                }
                
                // Add other fields if we have space
                for (const [key, value] of allFields) {
                    const lowerKey = key.toLowerCase();
                    if (!priorityFields[lowerKey] && previewFields.length < 4) {
                        // Truncate long values
                        const displayValue = value.toString().length > 20 
                            ? value.toString().substring(0, 20) + '...' 
                            : value.toString();
                        previewFields.push(`${key}: ${displayValue}`);
                    }
                }
                
                // Create a display name from available name fields in CSV data
                let displayName = 'Contact';
                const nameFields = ['name', 'firstname', 'first-name', 'username', 'user'];
                for (const field of nameFields) {
                    if (csvData[field]) {
                        displayName = csvData[field];
                        break;
                    }
                }
                
                // Try to combine first and last name from CSV data
                if (csvData['firstname'] || csvData['first-name']) {
                    const firstName = csvData['firstname'] || csvData['first-name'] || '';
                    const lastName = csvData['familyname'] || csvData['family-name'] || csvData['lastname'] || csvData['last-name'] || '';
                    if (firstName || lastName) {
                        displayName = `${firstName} ${lastName}`.trim();
                    }
                }
                
                // If still no name, try to use the first non-empty field as display name
                if (displayName === 'Contact' && allFields.length > 0) {
                    displayName = allFields[0][1].toString();
                    if (displayName.length > 20) {
                        displayName = displayName.substring(0, 20) + '...';
                    }
                }
                
                // Limit preview to 4 lines max
                const preview = previewFields.slice(0, 4).join('<br>');
                
                return `
                    <div class="contact-item clickable" data-contact-id="${contact.id}">
                        <div class="contact-header">
                            <div class="contact-name">${displayName}</div>
                            <div class="contact-actions">
                                <button class="eye-icon-btn" data-contact-id="${contact.id}" title="View details">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                        <circle cx="12" cy="12" r="3"></circle>
                                    </svg>
                                </button>
                            </div>
                        </div>
                        <div class="contact-preview">${preview}</div>
                    </div>
                `;
            }).join('');
        }

        // Update contact count
        document.getElementById('contact-count').textContent = `${contacts.length} contact${contacts.length !== 1 ? 's' : ''}`;
    }

    async loadContacts() {
        try {
            const result = await chrome.storage.local.get(['contacts']);
            this.contacts = result.contacts || [];
        } catch (error) {
            console.error('Error loading contacts:', error);
            this.contacts = [];
        }
    }

    async saveContacts() {
        try {
            await chrome.storage.local.set({ contacts: this.contacts });
        } catch (error) {
            console.error('Error saving contacts:', error);
        }
    }

    showContactDetailsModal(contactId) {
        const contact = this.contacts.find(c => c.id === contactId);
        if (!contact) {
            console.error('Contact not found with ID:', contactId);
            return;
        }

        const modal = document.getElementById('contact-details-modal');
        const content = document.getElementById('contact-details-content');
        
        // Get CSV data
        const csvData = contact.data || {};
        
        // Create contact details HTML
        let detailsHTML = '';
        
        // Add all CSV fields
        Object.entries(csvData).forEach(([key, value]) => {
            if (value && value.toString().trim()) {
                const displayKey = key.replace(/[-_]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
                detailsHTML += `
                    <div class="contact-detail-item">
                        <div class="contact-detail-label">${displayKey}:</div>
                        <div class="contact-detail-value">${value}</div>
                    </div>
                `;
            }
        });
        
        // Add contact metadata
        detailsHTML += `
            <div class="contact-detail-item">
                <div class="contact-detail-label">Contact ID:</div>
                <div class="contact-detail-value">${contact.id}</div>
            </div>
            <div class="contact-detail-item">
                <div class="contact-detail-label">Category:</div>
                <div class="contact-detail-value">${contact.category || 'General'}</div>
            </div>
        `;
        
        if (detailsHTML === '') {
            detailsHTML = '<div class="contact-detail-value empty">No contact details available</div>';
        }
        
        content.innerHTML = detailsHTML;
        modal.classList.add('show');
    }

    hideContactDetailsModal() {
        const modal = document.getElementById('contact-details-modal');
        modal.classList.remove('show');
    }
}

// Listen for messages from the background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'closeSidebar') {
        // Try to close the sidebar by navigating away or using window.close
        try {
            // This won't actually close the sidebar, but we can at least respond
            console.log('Received close sidebar message');
            sendResponse({ success: true });
        } catch (error) {
            console.error('Error handling close message:', error);
            sendResponse({ success: false, error: error.message });
        }
    }
});

// Initialize the sidebar when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.formDataSidebar = new FormDataSidebar();
});
