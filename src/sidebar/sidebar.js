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
        this.currentFormFields = [];
        this.currentMappings = [];
        this.pendingMapping = null;
        this.init();
    }

    init() {
        this.loadContacts();
        this.setupEventListeners();
        this.renderContactList();
    }

    setupEventListeners() {
        // Field Mapper button
        document.getElementById('field-mapper-btn').addEventListener('click', () => {
            this.showFieldMappingModal();
        });

        // Generate Random Contacts button
        document.getElementById('generate-contacts-btn').addEventListener('click', () => {
            this.generateRandomContacts();
        });

        // Import CSV button
        document.getElementById('import-csv-btn').addEventListener('click', () => {
            this.showCsvImportModal();
        });

        // Export CSV button
        document.getElementById('export-csv-btn').addEventListener('click', () => {
            this.exportToCsv();
        });

        // Cleanup button
        document.getElementById('cleanup-btn').addEventListener('click', () => {
            this.cleanupContacts();
        });

        // Search input
        const searchInput = document.getElementById('search-input');
        searchInput.addEventListener('input', (e) => {
            this.filterContacts(e.target.value);
        });
        
        // Clear search on double-click
        searchInput.addEventListener('dblclick', (e) => {
            e.target.value = '';
            this.filterContacts('');
        });

        // Modal close buttons
        document.getElementById('close-csv-modal').addEventListener('click', () => {
            this.hideCsvImportModal();
        });

        // Field mapping modal close buttons
        document.getElementById('close-field-mapping').addEventListener('click', () => {
            this.hideFieldMappingModal();
        });

        document.getElementById('close-field-mapping-btn').addEventListener('click', () => {
            this.hideFieldMappingModal();
        });

        // Save mappings button
        document.getElementById('save-mappings-btn').addEventListener('click', () => {
            this.saveFieldMappings();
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
                this.hideCsvImportModal();
                this.hideContactDetailsModal();
                this.hideFieldMappingModal();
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

    async generateCSVFromForm() {
        try {
            const response = await this.sendMessageToContentScript({ action: 'generateCSV' });
            
            if (response && response.success) {
                console.log(`✅ CSV generated successfully: ${response.fieldCount} fields found`);
                this.downloadGeneratedCSV(response.csvContent, response.fields);
                
                // Calculate number of rows generated
                const rowCount = response.csvContent.split('\n').length - 1; // Subtract header row
                NotificationSystem.show(`Test CSV generated! ${response.fieldCount} fields, ${rowCount} test rows created.`, 'success');
            } else {
                console.log('⚠️ CSV generation response:', response);
                NotificationSystem.show('Failed to generate CSV: ' + (response.error || 'Unknown error'), 'error');
            }
        } catch (error) {
            console.error('❌ CSV generation error:', error);
            NotificationSystem.show(error.message, 'error');
        }
    }

    downloadGeneratedCSV(csvContent, fields) {
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `form-test-data-${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    async generateRandomContacts() {
        try {
            const response = await this.sendMessageToContentScript({ action: 'generateCSV' });
            
            if (response && response.success) {
                console.log(`✅ Random contacts generated successfully: ${response.fieldCount} fields found`);
                this.processRandomContacts(response.fields);
                
                // Calculate number of contacts generated
                const maxOptions = Math.max(...response.fields.map(field => field.options.length || 1));
                const contactCount = Math.max(maxOptions, 10);
                NotificationSystem.show(`Random contacts generated! ${contactCount} contacts added to your list.`, 'success');
            } else {
                console.log('⚠️ Random contacts generation response:', response);
                NotificationSystem.show('Failed to generate random contacts: ' + (response.error || 'Unknown error'), 'error');
            }
        } catch (error) {
            console.error('❌ Random contacts generation error:', error);
            NotificationSystem.show(error.message, 'error');
        }
    }

    processRandomContacts(fields) {
        // Calculate number of contacts to generate
        const maxOptions = Math.max(...fields.map(field => field.options.length || 1));
        const contactCount = Math.max(maxOptions, 10);
        
        const newContacts = [];
        
        for (let i = 0; i < contactCount; i++) {
            const contactData = {};
            const csvHeaders = [];
            
            fields.forEach(field => {
                let value = '';
                
                if (field.options.length > 0) {
                    // For fields with options, cycle through them
                    const optionIndex = i % field.options.length;
                    value = field.options[optionIndex].value;
                } else {
                    // For fields without options, generate random values
                    value = this.getRandomValueForField(field.type, field.name, i);
                }
                
                contactData[field.name] = value;
                csvHeaders.push(field.name);
            });
            
            // Create contact object
            const contact = {
                id: Date.now() + Math.random() + i,
                data: contactData,
                csvHeaders: csvHeaders,
                category: 'generated'
            };
            
            newContacts.push(contact);
        }
        
        // Add to existing contacts
        this.contacts = [...this.contacts, ...newContacts];
        
        // Save and render
        this.saveContacts();
        this.renderContactList();
    }

    getRandomValueForField(fieldType, fieldName, index) {
        const lowerName = (fieldName || '').toLowerCase();
        
        // Common name patterns
        if (lowerName.includes('first') || lowerName.includes('given')) {
            return this.getRandomFirstName(index);
        }
        if (lowerName.includes('last') || lowerName.includes('family') || lowerName.includes('surname')) {
            return this.getRandomLastName(index);
        }
        if (lowerName.includes('email') || lowerName.includes('mail')) {
            return this.getRandomEmail(index);
        }
        if (lowerName.includes('phone') || lowerName.includes('tel') || lowerName.includes('mobile')) {
            return this.getRandomPhone(index);
        }
        if (lowerName.includes('address') || lowerName.includes('street')) {
            return this.getRandomAddress(index);
        }
        if (lowerName.includes('city')) {
            return this.getRandomCity(index);
        }
        if (lowerName.includes('zip') || lowerName.includes('postal')) {
            return this.getRandomZipCode(index);
        }
        if (lowerName.includes('company') || lowerName.includes('organization')) {
            return this.getRandomCompany(index);
        }
        if (lowerName.includes('job') || lowerName.includes('title') || lowerName.includes('position')) {
            return this.getRandomJobTitle(index);
        }
        
        // Field type based generation
        switch (fieldType) {
        case 'text':
        case 'search':
            return this.getRandomText(index);
        case 'email':
            return this.getRandomEmail(index);
        case 'password':
            return this.getRandomPassword(index);
        case 'tel':
            return this.getRandomPhone(index);
        case 'url':
            return this.getRandomUrl(index);
        case 'number':
            return this.getRandomNumber(index);
        case 'date':
            return this.getRandomDate(index);
        case 'time':
            return this.getRandomTime(index);
        case 'datetime-local':
            return this.getRandomDateTime(index);
        case 'color':
            return this.getRandomColor(index);
        case 'range':
            return this.getRandomRange(index);
        case 'textarea':
            return this.getRandomTextArea(index);
        default:
            return this.getRandomText(index);
        }
    }

    // Random data generators (copied from content script for sidebar use)
    getRandomFirstName(index) {
        const names = ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emily', 'James', 'Jessica', 'Robert', 'Ashley', 'William', 'Amanda', 'Richard', 'Jennifer', 'Charles', 'Lisa', 'Joseph', 'Nancy', 'Thomas', 'Karen'];
        return names[index % names.length];
    }

    getRandomLastName(index) {
        const names = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];
        return names[index % names.length];
    }

    getRandomEmail(index) {
        const domains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'company.com', 'example.org'];
        const firstNames = ['john', 'jane', 'mike', 'sarah', 'david', 'emily', 'james', 'jessica', 'bob', 'alice'];
        const firstName = firstNames[index % firstNames.length];
        const domain = domains[index % domains.length];
        return `${firstName}${index + 1}@${domain}`;
    }

    getRandomPhone(index) {
        const areaCodes = ['555', '123', '456', '789', '321', '654', '987', '147', '258', '369'];
        const areaCode = areaCodes[index % areaCodes.length];
        const number = String(1000000 + (index * 12345)).slice(1);
        return `+1-${areaCode}-${number.slice(0, 3)}-${number.slice(3)}`;
    }

    getRandomAddress(index) {
        const streets = ['Main St', 'Oak Ave', 'Pine Rd', 'Elm St', 'Cedar Ln', 'Maple Dr', 'First St', 'Second Ave', 'Park Rd', 'Garden St'];
        const street = streets[index % streets.length];
        const number = 100 + (index * 7);
        return `${number} ${street}`;
    }

    getRandomCity(index) {
        const cities = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose', 'Austin', 'Jacksonville', 'Fort Worth', 'Columbus', 'Charlotte', 'San Francisco', 'Indianapolis', 'Seattle', 'Denver', 'Washington'];
        return cities[index % cities.length];
    }

    getRandomZipCode(index) {
        return String(10000 + (index * 123)).slice(0, 5);
    }

    getRandomCompany(index) {
        const companies = ['Acme Corp', 'Tech Solutions', 'Global Industries', 'Innovation Inc', 'Future Systems', 'Digital Works', 'Creative Labs', 'Smart Solutions', 'NextGen Corp', 'Advanced Tech', 'Modern Systems', 'Elite Services', 'Prime Solutions', 'Ultimate Corp', 'Super Systems'];
        return companies[index % companies.length];
    }

    getRandomJobTitle(index) {
        const titles = ['Software Engineer', 'Marketing Manager', 'Sales Representative', 'Project Manager', 'Data Analyst', 'UX Designer', 'Product Manager', 'Business Analyst', 'Operations Manager', 'HR Specialist', 'Financial Analyst', 'Customer Success', 'DevOps Engineer', 'Quality Assurance', 'Content Writer'];
        return titles[index % titles.length];
    }

    getRandomText(index) {
        const texts = ['Sample Text', 'Test Data', 'Random Content', 'Example Value', 'Demo Text', 'Sample Input', 'Test Value', 'Example Data', 'Random Text', 'Sample Content'];
        return texts[index % texts.length];
    }

    getRandomPassword(index) {
        const passwords = ['password123', 'testpass456', 'demo789', 'sample123', 'test456', 'demo789', 'pass123', 'test789', 'demo456', 'sample789'];
        return passwords[index % passwords.length];
    }

    getRandomUrl(index) {
        const domains = ['example.com', 'test.org', 'demo.net', 'sample.io', 'example.org', 'test.com', 'demo.org', 'sample.net', 'example.io', 'test.net'];
        const domain = domains[index % domains.length];
        return `https://www.${domain}/page${index + 1}`;
    }

    getRandomNumber(index) {
        return String(100 + (index * 23));
    }

    getRandomDate(index) {
        const startDate = new Date(1990, 0, 1);
        const endDate = new Date(2005, 11, 31);
        const randomTime = startDate.getTime() + (index * 1000000000) % (endDate.getTime() - startDate.getTime());
        const randomDate = new Date(randomTime);
        return randomDate.toISOString().split('T')[0];
    }

    getRandomTime(index) {
        const hours = String((index * 2) % 24).padStart(2, '0');
        const minutes = String((index * 3) % 60).padStart(2, '0');
        return `${hours}:${minutes}`;
    }

    getRandomDateTime(index) {
        const date = this.getRandomDate(index);
        const time = this.getRandomTime(index);
        return `${date}T${time}`;
    }

    getRandomColor(index) {
        const colors = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF', '#FFA500', '#800080', '#008000', '#FFC0CB'];
        return colors[index % colors.length];
    }

    getRandomRange(index) {
        return String(10 + (index * 5) % 90);
    }

    getRandomTextArea(index) {
        const texts = [
            'This is a sample text area content for testing purposes.',
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
            'Sample comment or description text for form testing.',
            'This is a longer text area content to test text wrapping and formatting.',
            'Random text content generated for testing the form filling functionality.'
        ];
        return texts[index % texts.length];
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


    deleteContact(id) {
        if (confirm('Are you sure you want to delete this contact?')) {
            this.contacts = this.contacts.filter(c => c.id !== id);
            this.saveContacts();
            this.renderContactList();
        }
    }

    async fillFormWithContact(contactId) {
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

        try {
            const response = await this.sendMessageToContentScript({
                action: 'fillForm',
                data: contact
            });

            if (response && response.success) {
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
        } catch (error) {
            console.error('❌ Form filling error:', error);
            NotificationSystem.show(error.message, 'error');
        }
    }

    // Robust message sending with retry logic and automatic content script injection
    async sendMessageToContentScript(message, maxRetries = 3) {
        return new Promise((resolve, reject) => {
            chrome.tabs.query({ active: true, currentWindow: true }, async (tabs) => {
                if (chrome.runtime.lastError) {
                    reject(new Error('Error querying tabs: ' + chrome.runtime.lastError.message));
                    return;
                }

                if (!tabs || !tabs[0]) {
                    reject(new Error('No active tab found'));
                    return;
                }

                const tab = tabs[0];
                console.log('📤 Sending message to tab:', tab.id, tab.url);

                // Check if it's a restricted page
                if (tab.url.startsWith('chrome://') || tab.url.startsWith('chrome-extension://') || tab.url.startsWith('moz-extension://')) {
                    reject(new Error('Cannot access this page. Make sure you are on a regular webpage (not chrome:// or extension pages).'));
                    return;
                }

                let retryCount = 0;
                const sendMessage = async () => {
                    chrome.tabs.sendMessage(tab.id, message, async (response) => {
                        if (chrome.runtime.lastError) {
                            const error = chrome.runtime.lastError;
                            console.error('❌ Error sending message:', error.message || error);

                            // If it's a connection error and we haven't retried too many times
                            if (error.message && error.message.includes('Could not establish connection') && retryCount < maxRetries) {
                                retryCount++;
                                console.log(`🔄 Retrying message send (attempt ${retryCount}/${maxRetries})...`);
                                
                                // Try to inject content script on first retry
                                if (retryCount === 1) {
                                    try {
                                        console.log('🔧 Attempting to inject content script...');
                                        await chrome.scripting.executeScript({
                                            target: { tabId: tab.id },
                                            files: ['sidebar-content.js']
                                        });
                                        console.log('✅ Content script injected successfully');
                                        
                                        // Wait a bit for the script to initialize
                                        await new Promise(resolve => setTimeout(resolve, 200));
                                    } catch (injectionError) {
                                        console.warn('⚠️ Content script injection failed:', injectionError);
                                    }
                                }
                                
                                setTimeout(sendMessage, 500 * retryCount); // Exponential backoff
                                return;
                            }

                            // Final failure
                            reject(new Error('Content script not loaded. Try refreshing the page and try again.'));
                        } else {
                            resolve(response);
                        }
                    });
                };

                sendMessage();
            });
        });
    }

    filterContacts(searchTerm) {
        const filtered = this.contacts.filter(contact => {
            // Search through all contact data fields
            const searchLower = searchTerm.toLowerCase();
            return Object.values(contact.data).some(value => 
                String(value).toLowerCase().includes(searchLower)
            );
        });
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

    cleanupContacts() {
        if (this.contacts.length === 0) {
            return;
        }

        const contactCount = this.contacts.length;
        this.contacts = [];
        this.saveContacts();
        this.renderContactList();
        
        // Clear search input if it has text
        const searchInput = document.getElementById('search-input');
        if (searchInput.value) {
            searchInput.value = '';
        }
    }

    // Field Mapping Methods
    async showFieldMappingModal() {
        try {
            // Get form fields from the current page
            const response = await this.sendMessageToContentScript({ action: 'getFormFields' });
            
            if (response && response.success) {
                this.currentFormFields = response.fields;
                this.currentMappings = await this.loadFieldMappings();
                this.renderFieldMappingModal();
                
                const modal = document.getElementById('field-mapping-modal');
                if (modal) {
                    modal.classList.add('show');
                }
            } else {
                NotificationSystem.show('Could not detect form fields. Make sure you are on a page with a form.', 'warning');
            }
        } catch (error) {
            console.error('Error getting form fields:', error);
            NotificationSystem.show('Error detecting form fields: ' + error.message, 'error');
        }
    }

    hideFieldMappingModal() {
        const modal = document.getElementById('field-mapping-modal');
        if (modal) {
            modal.classList.remove('show');
        }
    }

    renderFieldMappingModal() {
        this.renderFormFields();
        this.renderCsvFields();
        this.renderMappings();
        this.setupDragAndDrop();
    }

    renderFormFields() {
        const formFieldsList = document.getElementById('form-fields-list');
        if (!formFieldsList || !this.currentFormFields) return;

        formFieldsList.innerHTML = this.currentFormFields.map(field => {
            const isMapped = this.currentMappings.some(mapping => mapping.formField === field.name);
            return `
                <div class="field-item ${isMapped ? 'mapped' : ''}" 
                     data-field-type="form" 
                     data-field-name="${field.name}"
                     data-field-type-attr="${field.type}"
                     draggable="${isMapped ? 'false' : 'true'}">
                    <div class="field-name">${field.name}</div>
                    <div class="field-type">${field.type}</div>
                </div>
            `;
        }).join('');
    }

    renderCsvFields() {
        const csvFieldsList = document.getElementById('csv-fields-list');
        if (!csvFieldsList) return;

        // Get unique CSV field names from all contacts
        const csvFields = new Set();
        this.contacts.forEach(contact => {
            if (contact.data) {
                Object.keys(contact.data).forEach(key => csvFields.add(key));
            }
        });

        const csvFieldsArray = Array.from(csvFields).sort();
        
        csvFieldsList.innerHTML = csvFieldsArray.map(fieldName => {
            const isMapped = this.currentMappings.some(mapping => mapping.csvField === fieldName);
            return `
                <div class="field-item ${isMapped ? 'mapped' : ''}" 
                     data-field-type="csv" 
                     data-field-name="${fieldName}"
                     draggable="${isMapped ? 'false' : 'true'}">
                    <div class="field-name">${fieldName}</div>
                    <div class="field-type">CSV</div>
                </div>
            `;
        }).join('');
    }

    renderMappings() {
        const mappingArea = document.getElementById('mapping-area');
        if (!mappingArea) return;

        if (this.currentMappings.length === 0) {
            mappingArea.innerHTML = `
                <div class="mapping-placeholder">
                    <p>Drag fields here to create mappings</p>
                </div>
            `;
            return;
        }

        mappingArea.innerHTML = this.currentMappings.map(mapping => `
            <div class="mapping-item" data-mapping-id="${mapping.id}">
                <div class="field-name">${mapping.csvField}</div>
                <div class="mapping-arrow">→</div>
                <div class="field-name">${mapping.formField}</div>
                <button class="mapping-remove" data-mapping-id="${mapping.id}">×</button>
            </div>
        `).join('');
    }

    setupDragAndDrop() {
        // Remove existing event listeners
        document.querySelectorAll('.field-item').forEach(item => {
            item.removeEventListener('dragstart', this.handleDragStart);
            item.removeEventListener('dragend', this.handleDragEnd);
        });

        document.querySelectorAll('.mapping-area').forEach(area => {
            area.removeEventListener('dragover', this.handleDragOver);
            area.removeEventListener('drop', this.handleDrop);
            area.removeEventListener('dragenter', this.handleDragEnter);
            area.removeEventListener('dragleave', this.handleDragLeave);
        });

        document.querySelectorAll('.mapping-remove').forEach(btn => {
            btn.removeEventListener('click', this.handleRemoveMapping);
        });

        // Add new event listeners
        document.querySelectorAll('.field-item').forEach(item => {
            item.addEventListener('dragstart', this.handleDragStart.bind(this));
            item.addEventListener('dragend', this.handleDragEnd.bind(this));
        });

        document.querySelectorAll('.mapping-area').forEach(area => {
            area.addEventListener('dragover', this.handleDragOver.bind(this));
            area.addEventListener('drop', this.handleDrop.bind(this));
            area.addEventListener('dragenter', this.handleDragEnter.bind(this));
            area.addEventListener('dragleave', this.handleDragLeave.bind(this));
        });

        document.querySelectorAll('.mapping-remove').forEach(btn => {
            btn.addEventListener('click', this.handleRemoveMapping.bind(this));
        });
    }

    handleDragStart(e) {
        const fieldItem = e.target.closest('.field-item');
        if (!fieldItem) return;

        e.dataTransfer.setData('text/plain', JSON.stringify({
            fieldType: fieldItem.dataset.fieldType,
            fieldName: fieldItem.dataset.fieldName,
            fieldTypeAttr: fieldItem.dataset.fieldTypeAttr
        }));

        fieldItem.classList.add('dragging');
    }

    handleDragEnd(e) {
        const fieldItem = e.target.closest('.field-item');
        if (fieldItem) {
            fieldItem.classList.remove('dragging');
        }
    }

    handleDragOver(e) {
        e.preventDefault();
    }

    handleDragEnter(e) {
        e.preventDefault();
        const mappingArea = e.target.closest('.mapping-area');
        if (mappingArea) {
            mappingArea.classList.add('drop-zone-active');
        }
    }

    handleDragLeave(e) {
        const mappingArea = e.target.closest('.mapping-area');
        if (mappingArea && !mappingArea.contains(e.relatedTarget)) {
            mappingArea.classList.remove('drop-zone-active');
        }
    }

    handleDrop(e) {
        e.preventDefault();
        const mappingArea = e.target.closest('.mapping-area');
        if (!mappingArea) return;

        mappingArea.classList.remove('drop-zone-active');

        try {
            const dragData = JSON.parse(e.dataTransfer.getData('text/plain'));
            
            // Check if we already have a mapping for this field
            const existingMapping = this.currentMappings.find(mapping => 
                mapping.formField === dragData.fieldName || mapping.csvField === dragData.fieldName
            );

            if (existingMapping) {
                NotificationSystem.show('This field is already mapped. Remove the existing mapping first.', 'warning');
                return;
            }

            // If this is the first field being dropped, we need to wait for the second field
            if (this.pendingMapping === null) {
                this.pendingMapping = dragData;
                NotificationSystem.show(`Now drag a ${dragData.fieldType === 'form' ? 'CSV' : 'form'} field to complete the mapping.`, 'info');
                return;
            }

            // Complete the mapping
            if (this.pendingMapping.fieldType !== dragData.fieldType) {
                const mapping = {
                    id: Date.now() + Math.random(),
                    csvField: this.pendingMapping.fieldType === 'csv' ? this.pendingMapping.fieldName : dragData.fieldName,
                    formField: this.pendingMapping.fieldType === 'form' ? this.pendingMapping.fieldName : dragData.fieldName
                };

                this.currentMappings.push(mapping);
                this.pendingMapping = null;
                this.renderFormFields();
                this.renderCsvFields();
                this.renderMappings();
                this.setupDragAndDrop();
                
                NotificationSystem.show('Field mapping created successfully!', 'success');
            } else {
                NotificationSystem.show('Please drag a field from the other column to create a mapping.', 'warning');
            }
        } catch (error) {
            console.error('Error handling drop:', error);
            NotificationSystem.show('Error creating mapping: ' + error.message, 'error');
        }
    }

    handleRemoveMapping(e) {
        const mappingId = e.target.dataset.mappingId;
        if (!mappingId) return;

        this.currentMappings = this.currentMappings.filter(mapping => mapping.id != mappingId);
        this.renderFormFields();
        this.renderCsvFields();
        this.renderMappings();
        this.setupDragAndDrop();
        
        NotificationSystem.show('Mapping removed successfully!', 'success');
    }

    async saveFieldMappings() {
        try {
            await this.saveFieldMappingsToStorage(this.currentMappings);
            NotificationSystem.show('Field mappings saved successfully!', 'success');
            this.hideFieldMappingModal();
        } catch (error) {
            console.error('Error saving mappings:', error);
            NotificationSystem.show('Error saving mappings: ' + error.message, 'error');
        }
    }

    async loadFieldMappings() {
        try {
            const result = await chrome.storage.local.get(['fieldMappings']);
            return result.fieldMappings || [];
        } catch (error) {
            console.error('Error loading field mappings:', error);
            return [];
        }
    }

    async saveFieldMappingsToStorage(mappings) {
        try {
            await chrome.storage.local.set({ fieldMappings: mappings });
        } catch (error) {
            console.error('Error saving field mappings to storage:', error);
            throw error;
        }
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
