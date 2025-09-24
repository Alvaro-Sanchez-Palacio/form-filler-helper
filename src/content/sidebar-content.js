// Content script for LS FR Helper Extension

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

function fillFormWithData(emailData) {
    console.log('📝 Filling form with data:', emailData.email);
    
    // Map email data to form fields with multiple possible field names
    const fieldMappings = {
        'address': [emailData.address, 'email', 'address'],
        'individual-type': [emailData.individualType, 'individual-type', 'individual_type', 'type', 'type_personne', 'person_type'],
        'title': [emailData.title, 'title', 'civility', 'civilite', 'civilité', 'mr_mme'],
        'family-name': [emailData.familyName, 'family-name', 'family_name', 'lastname', 'last_name', 'nom'],
        'first-name': [emailData.firstName, 'first-name', 'first_name', 'firstname', 'prenom', 'prénom'],
        'domicile': [emailData.domicile, 'domicile', 'residence', 'résidence'],
        'postal-code': [emailData.postalCode, 'postal-code', 'postal_code', 'zipcode', 'zip_code', 'code_postal'],
        'tax-income': [emailData.taxIncome, 'tax-income', 'tax_income', 'income', 'revenu', 'revenus'],
        'usage-name': [emailData.usageName, 'usage-name', 'usage_name', 'nickname', 'pseudo'],
        'birth-date': [emailData.birthDate, 'birth-date', 'birth_date', 'date_naissance', 'dob', 'date_naiss'],
        'tax-shares': [emailData.taxShares, 'tax-shares', 'tax_shares', 'shares', 'parts', 'parts_fiscales'],
        'vehicle-type': [emailData.vehicleType, 'vehicle-type', 'vehicle_type', 'type_vehicule', 'type_véhicule'],
        'national-type': [emailData.nationalType, 'national-type', 'national_type', 'type_national'],
        'vehicle-category': [emailData.vehicleCategory, 'vehicle-category', 'vehicle_category', 'categorie_vehicule', 'catégorie_véhicule'],
        'make': [emailData.make, 'make', 'marque', 'brand'],
        'model': [emailData.model, 'model', 'modele', 'modèle'],
        'energy-type': [emailData.energyType, 'energy-type', 'energy_type', 'type_energie', 'type_énergie'],
        'acquisition-type': [emailData.acquisitionType, 'acquisition-type', 'acquisition_type', 'type_acquisition'],
        'acquisition-cost': [emailData.acquisitionCost, 'acquisition-cost', 'acquisition_cost', 'prix_acquisition'],
        'order-number': [emailData.orderNumber, 'order-number', 'order_number', 'numero_commande', 'numéro_commande'],
        'order-date': [emailData.orderDate, 'order-date', 'order_date', 'date_commande'],
        'battery-value': [emailData.batteryValue, 'battery-value', 'battery_value', 'valeur_batterie'],
        'invoice-date': [emailData.invoiceDate, 'invoice-date', 'invoice_date', 'date_facture'],
        'order-document': [emailData.orderDocument, 'order-document', 'order_document', 'document_commande']
    };

    let fieldsFound = 0;
    let fieldsFilled = 0;

    // Fill form fields with multiple search strategies
    Object.entries(fieldMappings).forEach(([fieldType, [value, ...possibleIds]]) => {
        if (value) {
            let field = null;
            let isRadioGroup = false;
            
            // Try to find field by ID first
            for (const id of possibleIds) {
                field = document.getElementById(id);
                if (field) break;
            }
            
            // If not found by ID, check for radio button groups first
            if (!field) {
                for (const name of possibleIds) {
                    const radioGroup = document.querySelectorAll(`input[type="radio"][name="${name}"]`);
                    if (radioGroup.length > 0) {
                        field = radioGroup[0]; // Use first radio as representative
                        isRadioGroup = true;
                        break;
                    }
                }
            }
            
            // If still not found, try by name attribute for non-radio fields
            if (!field) {
                for (const name of possibleIds) {
                    field = document.querySelector(`input[name="${name}"], select[name="${name}"], textarea[name="${name}"]`);
                    if (field) break;
                }
            }
            
            // If still not found, try by placeholder or label
            if (!field) {
                for (const searchTerm of possibleIds) {
                    field = document.querySelector(`input[placeholder*="${searchTerm}"], input[placeholder*="${searchTerm.toLowerCase()}"], input[placeholder*="${searchTerm.toUpperCase()}"]`);
                    if (field) break;
                }
            }
            
            
            if (field) {
                fieldsFound++;
                
                if (isRadioGroup) {
                    // Handle radio button group - set checked property based on value
                    const radioGroup = document.querySelectorAll(`input[type="radio"][name="${field.name}"]`);
                    
                    // First uncheck all radio buttons in the group
                    radioGroup.forEach(radio => {
                        radio.checked = false;
                    });
                    
                    // Then check the one with matching value
                    let radioChecked = false;
                    for (const radio of radioGroup) {
                        if (radio.value === value) {
                            radio.checked = true;
                            radio.dispatchEvent(new Event('change', { bubbles: true }));
                            highlightField(radio);
                            radioChecked = true;
                            console.log(`✅ Radio: ${field.name} = ${value}`);
                            break;
                        }
                    }
                    
                    if (radioChecked) {
                        fieldsFilled++;
                    }
                } else if (field.value !== undefined) {
                    // Handle regular input fields
                    field.value = value;
                    field.dispatchEvent(new Event('input', { bubbles: true }));
                    field.dispatchEvent(new Event('change', { bubbles: true }));
                    highlightField(field);
                    fieldsFilled++;
                    console.log(`✅ Field: ${fieldType} = ${value}`);
                }
            }
        }
    });

    console.log(`📊 Summary: ${fieldsFilled}/${fieldsFound} fields filled`);
    
    // Handle special cases for name fields
    if (emailData.familyName && !emailData.firstName) {
        // Try to extract first name from family name if it contains both
        const nameParts = emailData.familyName.split(' ');
        if (nameParts.length >= 2) {
            const firstNameField = document.getElementById('first-name');
            const familyNameField = document.getElementById('family-name');
            
            if (firstNameField && familyNameField && 
                firstNameField.value !== undefined && familyNameField.value !== undefined) {
                firstNameField.value = nameParts[0];
                familyNameField.value = nameParts.slice(1).join(' ');
                highlightField(firstNameField);
                highlightField(familyNameField);
            }
        }
    }

    // Set default values for radio buttons if not already selected
    setDefaultRadioValues();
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
