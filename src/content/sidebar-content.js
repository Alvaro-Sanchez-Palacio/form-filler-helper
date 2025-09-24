// Content script for LS FR Helper Extension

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
    case 'fillForm':
        const result = fillFormWithData(request.data);
        sendResponse(result);
        break;
    default:
        sendResponse({ error: 'Unknown action' });
    }
});

function fillFormWithData(formData) {
    console.log('📝 Filling form with data:', formData);
    console.log('📝 Form data structure:', {
        hasData: !!formData.data,
        hasCsvHeaders: !!formData.csvHeaders,
        csvHeaders: formData.csvHeaders,
        dataKeys: formData.data ? Object.keys(formData.data) : 'no data object'
    });
    
    // Generate dynamic field mappings from CSV data
    const fieldMappings = generateDynamicFieldMappings(formData);
    console.log('📝 Generated field mappings:', fieldMappings);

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
                    console.log(`🔍 Match result:`, matchResult);
                    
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
