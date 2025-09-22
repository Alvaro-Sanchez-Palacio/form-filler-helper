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
    console.log('Filling form with data:', emailData);
    
    // Map email data to form fields with multiple possible field names
    const fieldMappings = {
        'address': [emailData.address, 'email', 'address'],
        'individual-type': [emailData.individualType, 'individual-type', 'individual_type', 'type'],
        'title': [emailData.title, 'title', 'civility'],
        'family-name': [emailData.familyName, 'family-name', 'family_name', 'lastname', 'last_name', 'nom'],
        'first-name': [emailData.firstName, 'first-name', 'first_name', 'firstname', 'prenom'],
        'domicile': [emailData.domicile, 'domicile', 'residence'],
        'postal-code': [emailData.postalCode, 'postal-code', 'postal_code', 'zipcode', 'zip_code', 'code_postal'],
        'tax-income': [emailData.taxIncome, 'tax-income', 'tax_income', 'income', 'revenu'],
        'usage-name': [emailData.usageName, 'usage-name', 'usage_name', 'nickname', 'pseudo'],
        'birth-date': [emailData.birthDate, 'birth-date', 'birth_date', 'date_naissance', 'dob'],
        'tax-shares': [emailData.taxShares, 'tax-shares', 'tax_shares', 'shares', 'parts'],
        'vehicle-type': [emailData.vehicleType, 'vehicle-type', 'vehicle_type', 'type_vehicule'],
        'national-type': [emailData.nationalType, 'national-type', 'national_type', 'type_national'],
        'vehicle-category': [emailData.vehicleCategory, 'vehicle-category', 'vehicle_category', 'categorie_vehicule'],
        'make': [emailData.make, 'make', 'marque', 'brand'],
        'model': [emailData.model, 'model', 'modele'],
        'energy-type': [emailData.energyType, 'energy-type', 'energy_type', 'type_energie'],
        'acquisition-type': [emailData.acquisitionType, 'acquisition-type', 'acquisition_type', 'type_acquisition'],
        'acquisition-cost': [emailData.acquisitionCost, 'acquisition-cost', 'acquisition_cost', 'prix_acquisition'],
        'order-number': [emailData.orderNumber, 'order-number', 'order_number', 'numero_commande'],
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
            
            // Try to find field by ID first
            for (const id of possibleIds) {
                field = document.getElementById(id);
                if (field) {
                    console.log(`Found field by ID: ${id}`);
                    break;
                }
            }
            
            // If not found by ID, try by name attribute
            if (!field) {
                for (const name of possibleIds) {
                    field = document.querySelector(`input[name="${name}"], select[name="${name}"], textarea[name="${name}"]`);
                    if (field) {
                        console.log(`Found field by name: ${name}`);
                        break;
                    }
                }
            }
            
            // If still not found, try by placeholder or label
            if (!field) {
                for (const searchTerm of possibleIds) {
                    field = document.querySelector(`input[placeholder*="${searchTerm}"], input[placeholder*="${searchTerm.toLowerCase()}"], input[placeholder*="${searchTerm.toUpperCase()}"]`);
                    if (field) {
                        console.log(`Found field by placeholder: ${searchTerm}`);
                        break;
                    }
                }
            }
            
            if (field) {
                fieldsFound++;
                if (field.value !== undefined) {
                    field.value = value;
                    // Trigger events to notify any listeners
                    field.dispatchEvent(new Event('input', { bubbles: true }));
                    field.dispatchEvent(new Event('change', { bubbles: true }));
                    highlightField(field);
                    fieldsFilled++;
                    console.log(`Filled field ${fieldType} with value: ${value}`);
                }
            } else {
                console.log(`Field not found for ${fieldType}, tried IDs: ${possibleIds.join(', ')}`);
            }
        }
    });

    console.log(`Form filling summary: ${fieldsFound} fields found, ${fieldsFilled} fields filled`);
    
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
    const individualTypeField = document.getElementById('individual-type');
    if (individualTypeField && !individualTypeField.querySelector('input:checked')) {
        const defaultOption = individualTypeField.querySelector('input[value="physical"]');
        if (defaultOption) {
            defaultOption.checked = true;
            defaultOption.dispatchEvent(new Event('change', { bubbles: true }));
        }
    }

    // Set default title if not already selected
    const titleField = document.getElementById('title');
    if (titleField && !titleField.querySelector('input:checked')) {
        const defaultOption = titleField.querySelector('input[value="M"]');
        if (defaultOption) {
            defaultOption.checked = true;
            defaultOption.dispatchEvent(new Event('change', { bubbles: true }));
        }
    }
}
