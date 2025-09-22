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
                <button class="notification-close" onclick="NotificationSystem.close(this)">&times;</button>
            </div>
            <p class="notification-message">${message}</p>
        `;

        container.appendChild(notification);

        // Auto-close after 5 seconds
        setTimeout(() => {
            this.close(notification.querySelector('.notification-close'));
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
            }, 300);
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

// Email Sidebar JavaScript
class EmailSidebar {
    constructor() {
        this.emails = [];
        this.currentEditId = null;
        this.init();
    }

    init() {
        this.loadEmails();
        this.setupEventListeners();
        this.renderEmailList();
    }

    setupEventListeners() {
        // Add email button
        document.getElementById('add-email-btn').addEventListener('click', () => {
            this.showEmailModal();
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
            this.filterEmails(e.target.value);
        });

        // Modal close buttons
        document.getElementById('close-modal').addEventListener('click', () => {
            this.hideEmailModal();
        });

        document.getElementById('close-csv-modal').addEventListener('click', () => {
            this.hideCsvImportModal();
        });

        document.getElementById('cancel-email').addEventListener('click', () => {
            this.hideEmailModal();
        });

        // Email form submission
        document.getElementById('email-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveEmail();
        });

        // CSV file handling
        this.setupCsvFileHandling();

        // Process CSV button
        document.getElementById('process-csv-btn').addEventListener('click', () => {
            this.processCsvImport();
        });

        // Close modals when clicking outside
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.hideEmailModal();
                this.hideCsvImportModal();
            }
        });

        // Handle email item clicks using event delegation
        document.getElementById('email-list').addEventListener('click', (e) => {
            const emailItem = e.target.closest('.email-item.clickable');
            if (emailItem) {
                const emailId = parseFloat(emailItem.dataset.emailId);
                this.fillFormWithEmail(emailId);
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

            const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
            const requiredHeaders = ['email', 'family-name', 'first-name'];
            
            // Check for required headers
            const missingHeaders = requiredHeaders.filter(req => 
                !headers.some(h => h === req)
            );
            
            if (missingHeaders.length > 0) {
                NotificationSystem.show(`Missing required columns: ${missingHeaders.join(', ')}`, 'error');
                return;
            }

            const newEmails = [];
            const errors = [];

            for (let i = 1; i < lines.length; i++) {
                try {
                    const values = lines[i].split(',').map(v => v.trim());
                    if (values.length !== headers.length) {
                        errors.push(`Row ${i + 1}: Column count mismatch`);
                        continue;
                    }

                    const emailData = {};
                    headers.forEach((header, index) => {
                        emailData[header] = values[index] || '';
                    });

                    // Validate required fields
                    if (!emailData.email || !emailData['family-name'] || !emailData['first-name']) {
                        errors.push(`Row ${i + 1}: Missing required fields`);
                        continue;
                    }

                    // Check for duplicates if skipDuplicates is enabled
                    if (skipDuplicates && this.emails.some(e => e.address === emailData.email)) {
                        continue;
                    }

                    newEmails.push({
                        id: Date.now() + Math.random(),
                        address: emailData.email,
                        individualType: emailData['individual-type'] || '',
                        title: emailData.title || '',
                        familyName: emailData['family-name'],
                        firstName: emailData['first-name'],
                        domicile: emailData.domicile || '',
                        postalCode: emailData['postal-code'] || '',
                        taxIncome: emailData['tax-income'] || '',
                        usageName: emailData['usage-name'] || '',
                        birthDate: emailData['birth-date'] || '',
                        taxShares: emailData['tax-shares'] || '',
                        vehicleType: emailData['vehicle-type'] || '',
                        nationalType: emailData['national-type'] || '',
                        vehicleCategory: emailData['vehicle-category'] || '',
                        make: emailData.make || '',
                        model: emailData.model || '',
                        energyType: emailData['energy-type'] || '',
                        acquisitionType: emailData['acquisition-type'] || '',
                        acquisitionCost: emailData['acquisition-cost'] || '',
                        orderNumber: emailData['order-number'] || '',
                        orderDate: emailData['order-date'] || '',
                        batteryValue: emailData['battery-value'] || '',
                        invoiceDate: emailData['invoice-date'] || '',
                        orderDocument: emailData['order-document'] || '',
                        category: 'vehicle' // Default category for this data
                    });
                } catch (error) {
                    errors.push(`Row ${i + 1}: ${error.message}`);
                }
            }

            if (errors.length > 0) {
                console.warn('CSV import errors:', errors);
            }

            if (replaceExisting) {
                this.emails = newEmails;
            } else {
                this.emails = [...this.emails, ...newEmails];
            }

            await this.saveEmails();
            this.renderEmailList();
            this.hideCsvImportModal();

            // Show success notification
            const message = `Successfully imported ${newEmails.length} emails${errors.length > 0 ? ` (${errors.length} errors)` : ''}`;
            NotificationSystem.show(message, 'success');

        } catch (error) {
            console.error('CSV import error:', error);
            NotificationSystem.show('Error importing CSV file: ' + error.message, 'error');
        }
    }

    exportToCsv() {
        if (this.emails.length === 0) {
            NotificationSystem.show('No emails to export.', 'warning');
            return;
        }

        const headers = [
            'email', 'individual-type', 'title', 'family-name', 'first-name', 'domicile', 
            'postal-code', 'tax-income', 'usage-name', 'birth-date', 'tax-shares', 
            'vehicle-type', 'national-type', 'vehicle-category', 'make', 'model', 
            'energy-type', 'acquisition-type', 'acquisition-cost', 'order-number', 
            'order-date', 'battery-value', 'invoice-date', 'order-document'
        ];
        const csvContent = [
            headers.join(','),
            ...this.emails.map(email => [
                email.address,
                email.individualType || '',
                email.title || '',
                email.familyName,
                email.firstName,
                email.domicile || '',
                email.postalCode || '',
                email.taxIncome || '',
                email.usageName || '',
                email.birthDate || '',
                email.taxShares || '',
                email.vehicleType || '',
                email.nationalType || '',
                email.vehicleCategory || '',
                email.make || '',
                email.model || '',
                email.energyType || '',
                email.acquisitionType || '',
                email.acquisitionCost || '',
                email.orderNumber || '',
                email.orderDate || '',
                email.batteryValue || '',
                email.invoiceDate || '',
                email.orderDocument || ''
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `emails-export-${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    showEmailModal(email = null) {
        this.currentEditId = email ? email.id : null;
        const modal = document.getElementById('email-modal');
        const title = document.getElementById('modal-title');
        
        if (email) {
            title.textContent = 'Edit Email';
            const emailAddressField = document.getElementById('email-address');
            const familyNameField = document.getElementById('family-name');
            const firstNameField = document.getElementById('first-name');
            const usageNameField = document.getElementById('usage-name');
            const birthDateField = document.getElementById('birth-date');
            const postalCodeField = document.getElementById('postal-code');
            const taxIncomeField = document.getElementById('tax-income');
            const taxSharesField = document.getElementById('tax-shares');
            const categoryField = document.getElementById('category');
            
            if (emailAddressField) emailAddressField.value = email.address;
            if (familyNameField) familyNameField.value = email.familyName;
            if (firstNameField) firstNameField.value = email.firstName;
            if (usageNameField) usageNameField.value = email.usageName;
            if (birthDateField) birthDateField.value = email.birthDate;
            if (postalCodeField) postalCodeField.value = email.postalCode;
            if (taxIncomeField) taxIncomeField.value = email.taxIncome;
            if (taxSharesField) taxSharesField.value = email.taxShares;
            if (categoryField) categoryField.value = email.category;
        } else {
            title.textContent = 'Add Email';
            const emailForm = document.getElementById('email-form');
            if (emailForm) {
                emailForm.reset();
            }
        }
        
        modal.classList.add('show');
    }

    hideEmailModal() {
        document.getElementById('email-modal').classList.remove('show');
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

    saveEmail() {
        const emailAddressField = document.getElementById('email-address');
        const familyNameField = document.getElementById('family-name');
        const firstNameField = document.getElementById('first-name');
        const usageNameField = document.getElementById('usage-name');
        const birthDateField = document.getElementById('birth-date');
        const postalCodeField = document.getElementById('postal-code');
        const taxIncomeField = document.getElementById('tax-income');
        const taxSharesField = document.getElementById('tax-shares');
        const categoryField = document.getElementById('category');
        
        const formData = {
            address: emailAddressField ? emailAddressField.value : '',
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
            // Edit existing email
            const index = this.emails.findIndex(e => e.id === this.currentEditId);
            if (index !== -1) {
                this.emails[index] = { ...this.emails[index], ...formData };
            }
        } else {
            // Add new email
            this.emails.push({
                id: Date.now() + Math.random(),
                ...formData
            });
        }

        this.saveEmails();
        this.renderEmailList();
        this.hideEmailModal();
    }

    deleteEmail(id) {
        if (confirm('Are you sure you want to delete this email?')) {
            this.emails = this.emails.filter(e => e.id !== id);
            this.saveEmails();
            this.renderEmailList();
        }
    }

    fillFormWithEmail(emailId) {
        const email = this.emails.find(e => e.id === emailId);
        if (!email) return;

        // Send message to content script to fill the form
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            if (tabs[0]) {
                chrome.tabs.sendMessage(tabs[0].id, {
                    action: 'fillForm',
                    data: email
                }, (response) => {
                    if (chrome.runtime.lastError) {
                        console.error('Error sending message:', chrome.runtime.lastError);
                        NotificationSystem.show('Error filling form. Make sure you are on a page with form fields.', 'error');
                    } else if (response && response.success) {
                        console.log(`Form filled successfully: ${response.fieldsFilled} fields filled`);
                        if (response.fieldsFilled === 0) {
                            NotificationSystem.show('No form fields were found to fill. Check the console for details.', 'warning');
                        } else {
                            NotificationSystem.show(`Form filled successfully! ${response.fieldsFilled} fields were filled.`, 'success');
                        }
                    } else {
                        console.log('Form filling response:', response);
                        NotificationSystem.show('Form filling completed, but some fields may not have been found.', 'warning');
                    }
                });
            }
        });
    }

    filterEmails(searchTerm) {
        const filtered = this.emails.filter(email => 
            email.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
            email.familyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            email.firstName.toLowerCase().includes(searchTerm.toLowerCase())
        );
        this.renderEmailList(filtered);
    }

    renderEmailList(emailsToRender = null) {
        const emailList = document.getElementById('email-list');
        const emails = emailsToRender || this.emails;

        if (emails.length === 0) {
            emailList.innerHTML = `
                <div style="text-align: center; padding: 2rem; color: var(--gray-500);">
                    <p>No emails found</p>
                    <p style="font-size: 0.875rem; margin-top: 0.5rem;">Add an email or import from CSV</p>
                </div>
            `;
        } else {
            emailList.innerHTML = emails.map(email => `
                <div class="email-item clickable" data-email-id="${email.id}">
                    <div class="email-address">${email.address}</div>
                    <div class="email-name">${email.firstName} ${email.familyName}</div>
                    <div class="email-category">${email.category}</div>
                </div>
            `).join('');
        }

        // Update email count
        document.getElementById('email-count').textContent = `${emails.length} email${emails.length !== 1 ? 's' : ''}`;
    }

    async loadEmails() {
        try {
            const result = await chrome.storage.local.get(['emails']);
            this.emails = result.emails || [];
        } catch (error) {
            console.error('Error loading emails:', error);
            this.emails = [];
        }
    }

    async saveEmails() {
        try {
            await chrome.storage.local.set({ emails: this.emails });
        } catch (error) {
            console.error('Error saving emails:', error);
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
    window.emailSidebar = new EmailSidebar();
});
