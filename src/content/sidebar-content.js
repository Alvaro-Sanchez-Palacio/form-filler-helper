// Content script for LS FR Helper Extension

// Analyze form fields and generate CSV data
function analyzeFormFields() {
    const formFields = [];
    const allInputs = document.querySelectorAll('input, select, textarea');
    
    allInputs.forEach(field => {
        if (field.type === 'hidden' || field.disabled) return;
        
        // Skip button-type inputs - they shouldn't be filled
        if (field.type === 'reset' || field.type === 'submit' || field.type === 'button') return;
        
        const fieldInfo = {
            name: field.name || field.id || '',
            type: field.type || field.tagName.toLowerCase(),
            label: getFieldLabel(field),
            options: []
        };
        
        // Get options for select elements
        if (field.tagName === 'SELECT') {
            const options = field.querySelectorAll('option');
            options.forEach(option => {
                if (option.value && option.value.trim() !== '') {
                    fieldInfo.options.push({
                        value: option.value,
                        text: option.textContent.trim()
                    });
                }
            });
        }
        
        // Get options for radio/checkbox groups
        if (field.type === 'radio' || field.type === 'checkbox') {
            const groupName = field.name;
            if (groupName) {
                const groupFields = document.querySelectorAll(`input[name="${groupName}"]`);
                groupFields.forEach(groupField => {
                    if (groupField.value && groupField.value.trim() !== '') {
                        fieldInfo.options.push({
                            value: groupField.value,
                            text: getFieldLabel(groupField) || groupField.value
                        });
                    }
                });
            }
        }
        
        // Only add fields that have a name or id
        if (fieldInfo.name) {
            formFields.push(fieldInfo);
        }
    });
    
    return formFields;
}

// Get field label from various sources
function getFieldLabel(field) {
    // Try to find associated label
    if (field.id) {
        const label = document.querySelector(`label[for="${field.id}"]`);
        if (label) return label.textContent.trim();
    }
    
    // Try to find parent label
    const parentLabel = field.closest('label');
    if (parentLabel) {
        const labelText = parentLabel.textContent.trim();
        if (labelText !== field.value) return labelText;
    }
    
    // Try to find nearby text
    const parent = field.parentElement;
    if (parent) {
        const textNodes = Array.from(parent.childNodes)
            .filter(node => node.nodeType === Node.TEXT_NODE)
            .map(node => node.textContent.trim())
            .filter(text => text.length > 0);
        
        if (textNodes.length > 0) {
            return textNodes[0];
        }
    }
    
    // Try placeholder
    if (field.placeholder) {
        return field.placeholder;
    }
    
    return '';
}

// Generate CSV content from form fields with random test data
function generateCSVFromFormFields(formFields) {
    if (formFields.length === 0) {
        return 'No form fields found';
    }
    
    // Generate headers
    const headers = formFields.map(field => field.name || field.label || 'field');
    const csvRows = [headers.join(',')];
    
    // Calculate number of test rows needed to cover all options
    const maxOptions = Math.max(...formFields.map(field => field.options.length || 1));
    const testRows = Math.max(maxOptions, 10); // At least 10 rows, or enough to cover all options
    
    // Generate test data rows
    for (let rowIndex = 0; rowIndex < testRows; rowIndex++) {
        const rowData = [];
        
        formFields.forEach(field => {
            let value = '';
            
            if (field.options.length > 0) {
                // For fields with options, cycle through them
                const optionIndex = rowIndex % field.options.length;
                value = field.options[optionIndex].value;
            } else {
                // For fields without options, generate random values
                value = getRandomValue(field.type, field.name, rowIndex);
            }
            
            rowData.push(escapeCSVValue(value));
        });
        
        csvRows.push(rowData.join(','));
    }
    
    return csvRows.join('\n');
}

// Escape CSV values to handle commas, quotes, and newlines
function escapeCSVValue(value) {
    if (value === null || value === undefined) {
        return '';
    }
    
    const stringValue = String(value);
    
    // If the value contains comma, quote, or newline, wrap it in quotes and escape quotes
    if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
        return '"' + stringValue.replace(/"/g, '""') + '"';
    }
    
    return stringValue;
}

// Get random value based on field type and name
function getRandomValue(fieldType, fieldName, rowIndex) {
    const lowerName = (fieldName || '').toLowerCase();
    
    // Common name patterns
    if (lowerName.includes('first') || lowerName.includes('given')) {
        return getRandomFirstName(rowIndex);
    }
    if (lowerName.includes('last') || lowerName.includes('family') || lowerName.includes('surname')) {
        return getRandomLastName(rowIndex);
    }
    if (lowerName.includes('email') || lowerName.includes('mail')) {
        return getRandomEmail(rowIndex);
    }
    if (lowerName.includes('phone') || lowerName.includes('tel') || lowerName.includes('mobile')) {
        return getRandomPhone(rowIndex);
    }
    if (lowerName.includes('address') || lowerName.includes('street')) {
        return getRandomAddress(rowIndex);
    }
    if (lowerName.includes('city')) {
        return getRandomCity(rowIndex);
    }
    if (lowerName.includes('zip') || lowerName.includes('postal')) {
        return getRandomZipCode(rowIndex);
    }
    if (lowerName.includes('company') || lowerName.includes('organization')) {
        return getRandomCompany(rowIndex);
    }
    if (lowerName.includes('job') || lowerName.includes('title') || lowerName.includes('position')) {
        return getRandomJobTitle(rowIndex);
    }
    
    // Field type based generation
    switch (fieldType) {
    case 'text':
    case 'search':
        return getRandomText(rowIndex);
    case 'email':
        return getRandomEmail(rowIndex);
    case 'password':
        return getRandomPassword(rowIndex);
    case 'tel':
        return getRandomPhone(rowIndex);
    case 'url':
        return getRandomUrl(rowIndex);
    case 'number':
        return getRandomNumber(rowIndex);
    case 'date':
        return getRandomDate(rowIndex);
    case 'time':
        return getRandomTime(rowIndex);
    case 'datetime-local':
        return getRandomDateTime(rowIndex);
    case 'color':
        return getRandomColor(rowIndex);
    case 'range':
        return getRandomRange(rowIndex);
    case 'textarea':
        return getRandomTextArea(rowIndex);
    default:
        return getRandomText(rowIndex);
    }
}

// Random data generators
function getRandomFirstName(index) {
    const names = ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emily', 'James', 'Jessica', 'Robert', 'Ashley', 'William', 'Amanda', 'Richard', 'Jennifer', 'Charles', 'Lisa', 'Joseph', 'Nancy', 'Thomas', 'Karen'];
    return names[index % names.length];
}

function getRandomLastName(index) {
    const names = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];
    return names[index % names.length];
}

function getRandomEmail(index) {
    const domains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'company.com', 'example.org'];
    const firstNames = ['john', 'jane', 'mike', 'sarah', 'david', 'emily', 'james', 'jessica', 'bob', 'alice'];
    const firstName = firstNames[index % firstNames.length];
    const domain = domains[index % domains.length];
    return `${firstName}${index + 1}@${domain}`;
}

function getRandomPhone(index) {
    const areaCodes = ['555', '123', '456', '789', '321', '654', '987', '147', '258', '369'];
    const areaCode = areaCodes[index % areaCodes.length];
    const number = String(1000000 + (index * 12345)).slice(1);
    return `+1-${areaCode}-${number.slice(0, 3)}-${number.slice(3)}`;
}

function getRandomAddress(index) {
    const streets = ['Main St', 'Oak Ave', 'Pine Rd', 'Elm St', 'Cedar Ln', 'Maple Dr', 'First St', 'Second Ave', 'Park Rd', 'Garden St'];
    const street = streets[index % streets.length];
    const number = 100 + (index * 7);
    return `${number} ${street}`;
}

function getRandomCity(index) {
    const cities = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose', 'Austin', 'Jacksonville', 'Fort Worth', 'Columbus', 'Charlotte', 'San Francisco', 'Indianapolis', 'Seattle', 'Denver', 'Washington'];
    return cities[index % cities.length];
}

function getRandomZipCode(index) {
    return String(10000 + (index * 123)).slice(0, 5);
}

function getRandomCompany(index) {
    const companies = ['Acme Corp', 'Tech Solutions', 'Global Industries', 'Innovation Inc', 'Future Systems', 'Digital Works', 'Creative Labs', 'Smart Solutions', 'NextGen Corp', 'Advanced Tech', 'Modern Systems', 'Elite Services', 'Prime Solutions', 'Ultimate Corp', 'Super Systems'];
    return companies[index % companies.length];
}

function getRandomJobTitle(index) {
    const titles = ['Software Engineer', 'Marketing Manager', 'Sales Representative', 'Project Manager', 'Data Analyst', 'UX Designer', 'Product Manager', 'Business Analyst', 'Operations Manager', 'HR Specialist', 'Financial Analyst', 'Customer Success', 'DevOps Engineer', 'Quality Assurance', 'Content Writer'];
    return titles[index % titles.length];
}

function getRandomText(index) {
    const texts = ['Sample Text', 'Test Data', 'Random Content', 'Example Value', 'Demo Text', 'Sample Input', 'Test Value', 'Example Data', 'Random Text', 'Sample Content'];
    return texts[index % texts.length];
}

function getRandomPassword(index) {
    const passwords = ['password123', 'testpass456', 'demo789', 'sample123', 'test456', 'demo789', 'pass123', 'test789', 'demo456', 'sample789'];
    return passwords[index % passwords.length];
}

function getRandomUrl(index) {
    const domains = ['example.com', 'test.org', 'demo.net', 'sample.io', 'example.org', 'test.com', 'demo.org', 'sample.net', 'example.io', 'test.net'];
    const domain = domains[index % domains.length];
    return `https://www.${domain}/page${index + 1}`;
}

function getRandomNumber(index) {
    return String(100 + (index * 23));
}

function getRandomDate(index) {
    const startDate = new Date(1990, 0, 1);
    const endDate = new Date(2005, 11, 31);
    const randomTime = startDate.getTime() + (index * 1000000000) % (endDate.getTime() - startDate.getTime());
    const randomDate = new Date(randomTime);
    return randomDate.toISOString().split('T')[0];
}

function getRandomTime(index) {
    const hours = String((index * 2) % 24).padStart(2, '0');
    const minutes = String((index * 3) % 60).padStart(2, '0');
    return `${hours}:${minutes}`;
}

function getRandomDateTime(index) {
    const date = getRandomDate(index);
    const time = getRandomTime(index);
    return `${date}T${time}`;
}

function getRandomColor(index) {
    const colors = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF', '#FFA500', '#800080', '#008000', '#FFC0CB'];
    return colors[index % colors.length];
}

function getRandomRange(index) {
    return String(10 + (index * 5) % 90);
}

function getRandomTextArea(index) {
    const texts = [
        'This is a sample text area content for testing purposes.',
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        'Sample comment or description text for form testing.',
        'This is a longer text area content to test text wrapping and formatting.',
        'Random text content generated for testing the form filling functionality.'
    ];
    return texts[index % texts.length];
}

// Get sample value based on field type (kept for backward compatibility)
function getSampleValue(fieldType) {
    return getRandomValue(fieldType, '', 0);
}

// Generate dynamic field mappings from CSV data
function generateDynamicFieldMappings(formData) {
    const fieldMappings = {};
    
    // If we have dynamic CSV data structure
    if (formData.data && formData.csvHeaders) {
        formData.csvHeaders.forEach(header => {
            const value = formData.data[header];
            if (value && value.trim() !== '') {
                fieldMappings[header] = generateFieldIdentifiers(header, value);
            }
        });
    } else {
        // Fallback to static mappings for backward compatibility
        const staticMappings = {
            'address': [formData.address, 'email', 'address'],
            'individual-type': [formData.individualType, 'individual-type', 'individual_type', 'type', 'type_personne', 'person_type'],
            'title': [formData.title, 'title', 'civility', 'civilite', 'civilité', 'mr_mme'],
            'family-name': [formData.familyName, 'family-name', 'family_name', 'lastname', 'last_name', 'nom'],
            'first-name': [formData.firstName, 'first-name', 'first_name', 'firstname', 'prenom', 'prénom'],
            'domicile': [formData.domicile, 'domicile', 'residence', 'résidence'],
            'postal-code': [formData.postalCode, 'postal-code', 'postal_code', 'zipcode', 'zip_code', 'code_postal'],
            'tax-income': [formData.taxIncome, 'tax-income', 'tax_income', 'income', 'revenu', 'revenus'],
            'usage-name': [formData.usageName, 'usage-name', 'usage_name', 'nickname', 'pseudo'],
            'birth-date': [formData.birthDate, 'birth-date', 'birth_date', 'date_naissance', 'dob', 'date_naiss'],
            'tax-shares': [formData.taxShares, 'tax-shares', 'tax_shares', 'shares', 'parts', 'parts_fiscales'],
            'vehicle-type': [formData.vehicleType, 'vehicle-type', 'vehicle_type', 'type_vehicule', 'type_véhicule'],
            'national-type': [formData.nationalType, 'national-type', 'national_type', 'type_national'],
            'vehicle-category': [formData.vehicleCategory, 'vehicle-category', 'vehicle_category', 'categorie_vehicule', 'catégorie_véhicule'],
            'make': [formData.make, 'make', 'marque', 'brand'],
            'model': [formData.model, 'model', 'modele', 'modèle'],
            'energy-type': [formData.energyType, 'energy-type', 'energy_type', 'type_energie', 'type_énergie'],
            'acquisition-type': [formData.acquisitionType, 'acquisition-type', 'acquisition_type', 'type_acquisition'],
            'acquisition-cost': [formData.acquisitionCost, 'acquisition-cost', 'acquisition_cost', 'prix_acquisition'],
            'order-number': [formData.orderNumber, 'order-number', 'order_number', 'numero_commande', 'numéro_commande'],
            'order-date': [formData.orderDate, 'order-date', 'order_date', 'date_commande'],
            'battery-value': [formData.batteryValue, 'battery-value', 'battery_value', 'valeur_batterie'],
            'invoice-date': [formData.invoiceDate, 'invoice-date', 'invoice_date', 'date_facture'],
            'order-document': [formData.orderDocument, 'order-document', 'order_document', 'document_commande']
        };
        
        Object.entries(staticMappings).forEach(([key, [value, ...identifiers]]) => {
            if (value) {
                fieldMappings[key] = [value, ...identifiers];
            }
        });
    }
    
    return fieldMappings;
}

// Generate multiple possible field identifiers for a given header
function generateFieldIdentifiers(header, value) {
    const identifiers = [value]; // Start with the actual value
    
    // Add the header as-is
    identifiers.push(header);
    
    // Add variations of the header
    const variations = [
        header.replace(/-/g, '_'),           // kebab-case to snake_case
        header.replace(/_/g, '-'),           // snake_case to kebab-case
        header.replace(/[-_]/g, ''),         // remove separators
        header.replace(/[-_]/g, ' '),        // replace with spaces
        header.toLowerCase(),
        header.toUpperCase(),
        header.charAt(0).toUpperCase() + header.slice(1).toLowerCase(), // Title case
    ];
    
    identifiers.push(...variations);
    
    // Add common field name patterns
    const commonPatterns = [
        header + '_field',
        header + '-field',
        'input_' + header,
        'input-' + header,
        'form_' + header,
        'form-' + header,
    ];
    
    identifiers.push(...commonPatterns);
    
    // Add semantic variations based on common field types
    const semanticMappings = {
        'email': ['email', 'e-mail', 'mail', 'email_address', 'email-address'],
        'phone': ['phone', 'telephone', 'mobile', 'tel', 'contact_number', 'contact-number'],
        'name': ['name', 'full_name', 'full-name', 'customer_name', 'customer-name'],
        'first_name': ['first_name', 'first-name', 'firstname', 'fname', 'given_name', 'given-name'],
        'last_name': ['last_name', 'last-name', 'lastname', 'lname', 'surname', 'family_name', 'family-name'],
        'address': ['address', 'street_address', 'street-address', 'street', 'location'],
        'city': ['city', 'town', 'municipality'],
        'country': ['country', 'nation', 'state'],
        'postal_code': ['postal_code', 'postal-code', 'zipcode', 'zip_code', 'zip-code', 'postcode'],
        'birth_date': ['birth_date', 'birth-date', 'date_of_birth', 'date-of-birth', 'dob', 'birthday'],
        'company': ['company', 'organization', 'org', 'employer', 'business'],
        'title': ['title', 'job_title', 'job-title', 'position', 'role'],
    };
    
    // Add semantic variations if header matches a known pattern
    Object.entries(semanticMappings).forEach(([pattern, variations]) => {
        if (header.includes(pattern) || pattern.includes(header)) {
            identifiers.push(...variations);
        }
    });
    
    // Remove duplicates and return
    return [...new Set(identifiers)];
}

// Enhanced field detection with multiple strategies
function findFormField(possibleIdentifiers) {
    let field = null;
    let isRadioGroup = false;
    
    for (const identifier of possibleIdentifiers) {
        // Strategy 1: Check for radio button groups FIRST (before individual ID matches)
        const radioGroup = document.querySelectorAll(`input[type="radio"][name="${identifier}"]`);
        if (radioGroup.length > 0) {
            field = radioGroup[0];
            isRadioGroup = true;
            break;
        }
        
        // Strategy 2: Check for checkbox groups FIRST (before individual ID matches)
        const checkboxGroup = document.querySelectorAll(`input[type="checkbox"][name="${identifier}"]`);
        if (checkboxGroup.length > 0) {
            field = checkboxGroup[0];
            isRadioGroup = true; // Treat checkboxes similar to radio buttons
            break;
        }
        
        // Strategy 3: Exact ID match
        field = document.getElementById(identifier);
        if (field) break;
        
        // Strategy 4: Partial ID match (contains)
        const idElements = document.querySelectorAll(`[id*="${identifier}"]`);
        if (idElements.length > 0) {
            field = idElements[0];
            break;
        }
        
        // Strategy 5: Name attribute match
        field = document.querySelector(`input[name="${identifier}"], select[name="${identifier}"], textarea[name="${identifier}"]`);
        if (field) break;
        
        // Strategy 6: Partial name match
        const nameElements = document.querySelectorAll(`input[name*="${identifier}"], select[name*="${identifier}"], textarea[name*="${identifier}"]`);
        if (nameElements.length > 0) {
            field = nameElements[0];
            break;
        }
        
        // Strategy 5: Placeholder match
        field = document.querySelector(`input[placeholder*="${identifier}"], input[placeholder*="${identifier.toLowerCase()}"], input[placeholder*="${identifier.toUpperCase()}"]`);
        if (field) break;
        
        // Strategy 6: Label text match
        const labels = document.querySelectorAll('label');
        for (const label of labels) {
            if (label.textContent.toLowerCase().includes(identifier.toLowerCase())) {
                const labelFor = label.getAttribute('for');
                if (labelFor) {
                    field = document.getElementById(labelFor);
                    if (field) break;
                }
            }
        }
        if (field) break;
        
        // Strategy 7: Data attribute match
        field = document.querySelector(`[data-field="${identifier}"], [data-name="${identifier}"], [data-label="${identifier}"]`);
        if (field) break;
        
        // Strategy 8: Class name match
        field = document.querySelector(`.${identifier}, [class*="${identifier}"]`);
        if (field) break;
        
        // Strategy 9: Check for single checkboxes by ID
        const singleCheckbox = document.getElementById(identifier);
        if (singleCheckbox && singleCheckbox.type === 'checkbox') {
            field = singleCheckbox;
            isRadioGroup = false; // Single checkbox, not a group
            break;
        }
    }
    
    return { field, isRadioGroup };
}

// Intelligent value matching for radio buttons and checkboxes
function matchFormValue(field, value, isRadioGroup) {
    // Handle checkboxes (both single and groups)
    if (field.type === 'checkbox') {
        const groupName = field.name;
        const groupOptions = groupName ? document.querySelectorAll(`input[type="checkbox"][name="${groupName}"]`) : [];
        const isSingleCheckbox = !groupName || groupOptions.length <= 1;

        if (isSingleCheckbox) {
            // Single checkbox - set based on boolean value
            const truthy = ['true', '1', 'yes', 'y', 'on', 'checked'];
            const falsy = ['false', '0', 'no', 'n', 'off', 'unchecked', ''];
            const normalized = String(value).trim().toLowerCase();

            if (truthy.includes(normalized)) {
                return { success: true, matchedValue: true, matchedOption: field, setChecked: true };
            }
            if (falsy.includes(normalized)) {
                return { success: true, matchedValue: false, matchedOption: field, setChecked: false };
            }
            // If value equals the checkbox value, also treat as true
            if (field.value && field.value.toLowerCase() === normalized) {
                return { success: true, matchedValue: true, matchedOption: field, setChecked: true };
            }
            return { success: false, matchedValue: null };
        } else {
            // Multiple checkboxes with same name - try to match by value or ID
            const normalized = String(value).trim().toLowerCase();
            
            // Try to match by checkbox value
            for (const option of groupOptions) {
                if (option.value && option.value.toLowerCase() === normalized) {
                    return { success: true, matchedValue: option.value, matchedOption: option };
                }
            }
            
            // Try to match by ID (e.g., "my-check-1", "my-check-2")
            for (const option of groupOptions) {
                if (option.id && option.id.toLowerCase().includes(normalized)) {
                    return { success: true, matchedValue: option.value, matchedOption: option };
                }
            }
            
            // If value is "checked" or "unchecked", apply to all checkboxes in group
            if (normalized === 'checked') {
                return { success: true, matchedValue: 'checked', matchedOption: groupOptions[0], setAllChecked: true };
            }
            if (normalized === 'unchecked') {
                return { success: true, matchedValue: 'unchecked', matchedOption: groupOptions[0], setAllChecked: false };
            }
            
            return { success: false, matchedValue: null };
        }
    }

    if (!isRadioGroup) {
        return { success: true, matchedValue: value };
    }

    const groupName = field.name;
    const options = document.querySelectorAll(`input[type="radio"][name="${groupName}"], input[type="checkbox"][name="${groupName}"]`);

    // Try exact match first
    for (const option of options) {
        if (option.value === value) {
            return { success: true, matchedValue: value, matchedOption: option };
        }
    }

    // Try matching by element id (useful when radios have no value attribute)
    const normalized = String(value).trim().toLowerCase();
    for (const option of options) {
        if (option.id && option.id.toLowerCase() === normalized) {
            return { success: true, matchedValue: option.id, matchedOption: option };
        }
    }
    for (const option of options) {
        if (option.id && option.id.toLowerCase().includes(normalized)) {
            return { success: true, matchedValue: option.id, matchedOption: option };
        }
    }

    // Try numeric index (e.g., "1" => first option, "2" => second option)
    if (/^\d+$/.test(normalized)) {
        const idx = parseInt(normalized, 10) - 1;
        if (idx >= 0 && idx < options.length) {
            return { success: true, matchedValue: options[idx].id || options[idx].value, matchedOption: options[idx] };
        }
    }
    
    // Try case-insensitive match
    for (const option of options) {
        if (option.value.toLowerCase() === value.toLowerCase()) {
            return { success: true, matchedValue: option.value, matchedOption: option };
        }
    }
    
    // Try partial match
    for (const option of options) {
        if (option.value.toLowerCase().includes(value.toLowerCase()) || 
            value.toLowerCase().includes(option.value.toLowerCase())) {
            return { success: true, matchedValue: option.value, matchedOption: option };
        }
    }
    
    // Try semantic matching
    const semanticMatches = {
        'male': ['m', 'mr', 'masculine', 'man'],
        'female': ['f', 'mrs', 'ms', 'miss', 'feminine', 'woman'],
        'yes': ['y', 'true', '1', 'on', 'checked'],
        'no': ['n', 'false', '0', 'off', 'unchecked'],
        'individual': ['person', 'physical', 'natural'],
        'company': ['business', 'corporate', 'legal', 'entity'],
        'new': ['neuf', 'nouveau', 'recent'],
        'used': ['occasion', 'second-hand', 'pre-owned'],
    };
    
    for (const [semantic, variations] of Object.entries(semanticMatches)) {
        if (variations.includes(value.toLowerCase())) {
            for (const option of options) {
                if (option.value.toLowerCase() === semantic) {
                    return { success: true, matchedValue: option.value, matchedOption: option };
                }
            }
        }
    }
    
    return { success: false, matchedValue: null };
}

// Listen for messages from the sidebar
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    switch (request.action) {
    case 'ping':
        // Respond to ping to confirm content script is loaded
        sendResponse({ success: true, message: 'Content script ready' });
        break;
    case 'fillForm': {
        fillFormWithData(request.data).then(result => {
            sendResponse(result);
        }).catch(error => {
            sendResponse({ success: false, error: error.message });
        });
        return true; // Keep message channel open for async response
    }
    case 'generateCSV':
        try {
            const formFields = analyzeFormFields();
            const csvContent = generateCSVFromFormFields(formFields);
            sendResponse({ 
                success: true, 
                csvContent: csvContent,
                fieldCount: formFields.length,
                fields: formFields
            });
        } catch (error) {
            sendResponse({ 
                success: false, 
                error: error.message 
            });
        }
        break;
    case 'getFormFields':
        try {
            const formFields = analyzeFormFields();
            sendResponse({ 
                success: true, 
                fields: formFields
            });
        } catch (error) {
            sendResponse({ 
                success: false, 
                error: error.message 
            });
        }
        break;
    default:
        sendResponse({ error: 'Unknown action' });
    }
});

// Generate field mappings from saved user mappings
function generateMappingsFromSaved(formData, savedMappings) {
    const fieldMappings = {};
    
    savedMappings.forEach(mapping => {
        const csvValue = formData.data[mapping.csvField];
        if (csvValue && csvValue.toString().trim() !== '') {
            // Create mapping entry with the form field name as the key
            fieldMappings[mapping.formField] = [csvValue, mapping.formField];
        }
    });
    
    return fieldMappings;
}

async function fillFormWithData(formData) {
    console.log('📝 Filling form with data:', formData);
    console.log('📝 Form data structure:', {
        hasData: !!formData.data,
        hasCsvHeaders: !!formData.csvHeaders,
        csvHeaders: formData.csvHeaders,
        dataKeys: formData.data ? Object.keys(formData.data) : 'no data object'
    });
    
    // Load saved field mappings
    let savedMappings = [];
    try {
        const result = await chrome.storage.local.get(['fieldMappings']);
        savedMappings = result.fieldMappings || [];
        console.log('📝 Loaded saved field mappings:', savedMappings);
    } catch (error) {
        console.warn('⚠️ Could not load saved field mappings:', error);
    }
    
    // Use saved mappings if available, otherwise fall back to dynamic mappings
    let fieldMappings;
    if (savedMappings.length > 0) {
        fieldMappings = generateMappingsFromSaved(formData, savedMappings);
        console.log('📝 Using saved field mappings:', fieldMappings);
    } else {
        fieldMappings = generateDynamicFieldMappings(formData);
        console.log('📝 Using dynamic field mappings:', fieldMappings);
    }

    let fieldsFound = 0;
    let fieldsFilled = 0;

    // Fill form fields using dynamic field detection
    Object.entries(fieldMappings).forEach(([fieldType, possibleIdentifiers]) => {
        const value = possibleIdentifiers[0]; // First element is always the value
        const identifiers = possibleIdentifiers.slice(1); // Rest are field identifiers
        
        if (value && value.trim() !== '') {
            // Use enhanced field detection
            const { field, isRadioGroup } = findFormField(identifiers);
            
            if (field) {
                fieldsFound++;
                
                if (isRadioGroup) {
                    // Handle radio button/checkbox groups with intelligent matching
                    console.log(`🔍 Processing ${field.type} group: ${field.name}, value: ${value}`);
                    const matchResult = matchFormValue(field, value, isRadioGroup);
                    console.log('🔍 Match result:', matchResult);
                    
                    if (matchResult.success) {
                        const groupSelector = `input[type="radio"][name="${field.name}"], input[type="checkbox"][name="${field.name}"]`;
                        const groupOptions = document.querySelectorAll(groupSelector);
                        
                        // Handle checkbox groups with setAllChecked
                        if (matchResult.setAllChecked !== undefined) {
                            groupOptions.forEach(option => {
                                option.checked = matchResult.setAllChecked;
                                option.dispatchEvent(new Event('change', { bubbles: true }));
                                highlightField(option);
                            });
                            fieldsFilled++;
                            console.log(`✅ Checkbox Group: ${field.name} all set to ${matchResult.setAllChecked}`);
                        }
                        // If matchedOption is provided, we uncheck the group and set it
                        else if (matchResult.matchedOption) {
                            if (field.type === 'radio') {
                                // For radio buttons, uncheck all first
                                groupOptions.forEach(option => { option.checked = false; });
                            }
                            matchResult.matchedOption.checked = matchResult.setChecked === false ? false : true;
                            matchResult.matchedOption.dispatchEvent(new Event('change', { bubbles: true }));
                            highlightField(matchResult.matchedOption);
                            fieldsFilled++;
                            console.log(`✅ Radio/Checkbox: ${field.name} = ${matchResult.matchedValue} (matched from ${value})`);
                        } else if (field.type === 'checkbox' && (matchResult.setChecked === true || matchResult.setChecked === false)) {
                            // Single checkbox without name-group: set directly
                            field.checked = matchResult.setChecked === true;
                            field.dispatchEvent(new Event('change', { bubbles: true }));
                            highlightField(field);
                            fieldsFilled++;
                            console.log(`✅ Checkbox: ${field.id || field.name} set to ${field.checked}`);
                        }
                    } else {
                        console.log(`⚠️ No matching option found for ${field.name || field.id} with value: ${value}`);
                    }
                } else if (field.type === 'checkbox') {
                    // Handle single checkboxes
                    const matchResult = matchFormValue(field, value, false);
                    if (matchResult.success && (matchResult.setChecked === true || matchResult.setChecked === false)) {
                        field.checked = matchResult.setChecked === true;
                        field.dispatchEvent(new Event('change', { bubbles: true }));
                        highlightField(field);
                        fieldsFilled++;
                        console.log(`✅ Checkbox: ${field.id || field.name} set to ${field.checked} (from ${value})`);
                    } else {
                        console.log(`⚠️ Could not determine checkbox state for ${field.id || field.name} with value: ${value}`);
                    }
                } else if (field.tagName === 'SELECT') {
                    // Handle select dropdowns (both single and multi-select)
                    const options = field.querySelectorAll('option');
                    const isMultiSelect = field.hasAttribute('multiple');
                    
                    // Clear all previously selected options first
                    options.forEach(option => {
                        option.selected = false;
                    });
                    
                    if (isMultiSelect) {
                        // Handle multi-select: value can be comma-separated
                        const valuesToSelect = value.split(',').map(v => v.trim()).filter(v => v);
                        let matchedCount = 0;
                        
                        for (const val of valuesToSelect) {
                            let matched = false;
                            
                            // Try exact value match first
                            for (const option of options) {
                                if (option.value === val) {
                                    option.selected = true;
                                    matched = true;
                                    matchedCount++;
                                    console.log(`✅ Multi-select: ${fieldType} = ${val} (exact match)`);
                                    break;
                                }
                            }
                            
                            // Try text content match if no exact value match
                            if (!matched) {
                                for (const option of options) {
                                    if (option.textContent.trim() === val) {
                                        option.selected = true;
                                        matched = true;
                                        matchedCount++;
                                        console.log(`✅ Multi-select: ${fieldType} = ${val} (text match)`);
                                        break;
                                    }
                                }
                            }
                            
                            if (!matched) {
                                console.log(`⚠️ No matching option found for multi-select ${fieldType} with value: ${val}`);
                            }
                        }
                        
                        if (matchedCount > 0) {
                            field.dispatchEvent(new Event('change', { bubbles: true }));
                            highlightField(field);
                            fieldsFilled++;
                            console.log(`✅ Multi-select: ${fieldType} - ${matchedCount} options selected`);
                        }
                    } else {
                        // Handle single select
                        let matched = false;
                        
                        // Try exact value match first
                        for (const option of options) {
                            if (option.value === value) {
                                option.selected = true;
                                field.dispatchEvent(new Event('change', { bubbles: true }));
                                highlightField(field);
                                fieldsFilled++;
                                console.log(`✅ Select: ${fieldType} = ${value} (exact match)`);
                                matched = true;
                                break;
                            }
                        }
                        
                        // Try text content match if no exact value match
                        if (!matched) {
                            for (const option of options) {
                                if (option.textContent.trim() === value) {
                                    option.selected = true;
                                    field.dispatchEvent(new Event('change', { bubbles: true }));
                                    highlightField(field);
                                    fieldsFilled++;
                                    console.log(`✅ Select: ${fieldType} = ${value} (text match)`);
                                    matched = true;
                                    break;
                                }
                            }
                        }
                        
                        if (!matched) {
                            console.log(`⚠️ No matching option found for select ${fieldType} with value: ${value}`);
                        }
                    }
                } else if (field.value !== undefined) {
                    // Handle regular input fields
                    if (field.type === 'file') {
                        // Skip file inputs - they can't be set programmatically for security reasons
                        console.log(`⚠️ Skipping file input: ${fieldType} (cannot be set programmatically)`);
                    } else if (field.type === 'reset' || field.type === 'submit' || field.type === 'button') {
                        // Skip button-type inputs - they shouldn't have their values changed
                        console.log(`⚠️ Skipping ${field.type} input: ${fieldType} (button type should not be modified)`);
                    } else {
                        field.value = value;
                        field.dispatchEvent(new Event('input', { bubbles: true }));
                        field.dispatchEvent(new Event('change', { bubbles: true }));
                        highlightField(field);
                        fieldsFilled++;
                        console.log(`✅ Field: ${fieldType} = ${value}`);
                    }
                }
            } else {
                console.log(`⚠️ No form field found for ${fieldType} with identifiers:`, identifiers);
            }
        }
    });

    console.log(`📊 Summary: ${fieldsFilled}/${fieldsFound} fields filled`);
    
    // Return result for debugging
    const result = {
        success: fieldsFilled > 0,
        fieldsFound,
        fieldsFilled,
        fieldMappings: Object.keys(fieldMappings),
        errors: []
    };
    
    console.log('📊 Form filling result:', result);
    
    // Handle special cases for name fields
    const familyName = formData.data ? formData.data['family-name'] || formData.data['family_name'] || formData.data['last_name'] : formData.familyName;
    const firstName = formData.data ? formData.data['first-name'] || formData.data['first_name'] : formData.firstName;
    
    if (familyName && !firstName) {
        // Try to extract first name from family name if it contains both
        const nameParts = familyName.split(' ');
        if (nameParts.length >= 2) {
            // Try to find first name and family name fields dynamically
            const firstNameField = findFormField(['first-name', 'first_name', 'firstname', 'fname', 'given_name', 'given-name']).field;
            const familyNameField = findFormField(['family-name', 'family_name', 'last_name', 'lastname', 'lname', 'surname']).field;
            
            if (firstNameField && familyNameField && 
                firstNameField.value !== undefined && familyNameField.value !== undefined) {
                firstNameField.value = nameParts[0];
                familyNameField.value = nameParts.slice(1).join(' ');
                highlightField(firstNameField);
                highlightField(familyNameField);
                console.log(`✅ Special case: Split name "${familyName}" into first="${nameParts[0]}" and last="${nameParts.slice(1).join(' ')}"`);
            }
        }
    }

    // Set default values for radio buttons if not already selected
    setDefaultRadioValues();
    
    return result;
}

function highlightField(field) {
    // Add visual feedback
    field.style.backgroundColor = '#dbeafe';
    field.style.borderColor = '#2563eb';
    
    setTimeout(() => {
        field.style.backgroundColor = '';
        field.style.borderColor = '';
    }, 2000);
}

function setDefaultRadioValues() {
    // Set default individual type if not already selected
    const individualTypeSelectors = [
        'input[type="radio"][name="individual-type"]',
        'input[type="radio"][name="individual_type"]',
        'input[type="radio"][name="type"]',
        'input[type="radio"][name="type_personne"]'
    ];
    
    for (const selector of individualTypeSelectors) {
        const radioGroup = document.querySelectorAll(selector);
        if (radioGroup.length > 0 && !document.querySelector(`${selector}:checked`)) {
            const defaultOption = document.querySelector(`${selector}[value="physical"]`);
            if (defaultOption) {
                defaultOption.checked = true;
                defaultOption.dispatchEvent(new Event('change', { bubbles: true }));
                console.log('Set default individual type to physical');
                break;
            }
        }
    }

    // Set default title if not already selected
    const titleSelectors = [
        'input[type="radio"][name="title"]',
        'input[type="radio"][name="civility"]',
        'input[type="radio"][name="civilite"]',
        'input[type="radio"][name="mr_mme"]'
    ];
    
    for (const selector of titleSelectors) {
        const radioGroup = document.querySelectorAll(selector);
        if (radioGroup.length > 0 && !document.querySelector(`${selector}:checked`)) {
            const defaultOption = document.querySelector(`${selector}[value="M"]`);
            if (defaultOption) {
                defaultOption.checked = true;
                defaultOption.dispatchEvent(new Event('change', { bubbles: true }));
                console.log('Set default title to M');
                break;
            }
        }
    }
}
