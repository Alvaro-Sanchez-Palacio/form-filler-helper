// Background script for Form Filler Helper Extension
console.log('Form Filler Helper background script starting...');

// Ensure Chrome APIs are available
if (typeof chrome === 'undefined') {
    console.error('Chrome APIs not available');
    throw new Error('Chrome APIs not available');
}

// Check Chrome API availability
console.log('Chrome APIs available:');
console.log('- chrome.runtime:', !!chrome.runtime);
console.log('- chrome.action:', !!chrome.action);
console.log('- chrome.sidePanel:', !!chrome.sidePanel);
console.log('- chrome.contextMenus:', !!chrome.contextMenus);
console.log('- chrome.commands:', !!chrome.commands);
console.log('- chrome.tabs:', !!chrome.tabs);

// Note: We no longer track sidebar state since we always just open the sidebar
// and let users close it with the X button

// Extension installation handler
if (typeof chrome.runtime !== 'undefined' && chrome.runtime.onInstalled) {
    chrome.runtime.onInstalled.addListener(() => {
        console.log('Form Filler Helper Extension installed');

        // Create context menu items
        if (chrome.contextMenus) {
            chrome.contextMenus.create({
                id: 'addEmailToSidebar',
                title: 'Add email to sidebar',
                contexts: ['selection']
            });

            chrome.contextMenus.create({
                id: 'openEmailSidebar',
                title: 'Toggle Form Filler Helper',
                contexts: ['page']
            });
        } else {
            console.log('chrome.contextMenus not available');
        }
    });
} else {
    console.log('chrome.runtime.onInstalled not available');
}

// Note: No need to clean up sidebar state since we don't track it anymore

// Handle extension icon click - always open sidebar
chrome.action.onClicked.addListener(async (tab) => {
    console.log('=== EXTENSION ICON CLICKED ===');
    console.log('Tab ID:', tab.id);
    console.log('Tab URL:', tab.url);
    
    const tabId = tab.id;
    
    try {
        console.log('Opening sidebar...');
        
        // Check if we have the required APIs
        if (!chrome.sidePanel) {
            console.error('chrome.sidePanel API not available');
            return;
        }
        
        if (!chrome.sidePanel.open) {
            console.error('chrome.sidePanel.open method not available');
            return;
        }
        
        // Always try to open the sidebar
        await chrome.sidePanel.open({ tabId });
        console.log('Successfully opened sidebar for tab:', tabId);
        
    } catch (error) {
        console.error('Error opening sidebar:', error);
        console.error('Error details:', {
            name: error.name,
            message: error.message
        });
    }
});

// Handle messages from content scripts and sidebar
if (typeof chrome.runtime !== 'undefined' && chrome.runtime.onMessage) {
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
        switch (request.action) {
            case 'openSidebar':
                if (sender.tab && chrome.sidePanel && chrome.sidePanel.open) {
                    chrome.sidePanel.open({ tabId: sender.tab.id });
                }
                sendResponse({ success: true });
                break;

            case 'getPageEmails':
                // Forward to content script
                if (chrome.tabs && chrome.tabs.query && chrome.tabs.sendMessage) {
                    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
                        if (tabs[0]) {
                            chrome.tabs.sendMessage(tabs[0].id, request, (response) => {
                                sendResponse(response);
                            });
                        }
                    });
                } else {
                    sendResponse({ error: 'Chrome tabs API not available' });
                }
                return true; // Keep message channel open for async response

            case 'insertEmail':
                // Forward to content script
                if (chrome.tabs && chrome.tabs.query && chrome.tabs.sendMessage) {
                    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
                        if (tabs[0]) {
                            chrome.tabs.sendMessage(tabs[0].id, request, (response) => {
                                sendResponse(response);
                            });
                        }
                    });
                } else {
                    sendResponse({ error: 'Chrome tabs API not available' });
                }
                return true; // Keep message channel open for async response

            default:
                sendResponse({ error: 'Unknown action' });
        }
    });
} else {
    console.log('chrome.runtime.onMessage not available');
}

// Note: We no longer need to track side panel events since we always just open the sidebar


// Context menu for email-related actions (moved to onInstalled above)
if (typeof chrome.contextMenus !== 'undefined' && chrome.contextMenus.onClicked) {
    chrome.contextMenus.onClicked.addListener((info, tab) => {
        switch (info.menuItemId) {
            case 'addEmailToSidebar':
                // Check if selection looks like an email
                const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/;
                if (emailRegex.test(info.selectionText)) {
                    // Store the email temporarily and open sidebar
                    chrome.storage.local.set({
                        pendingEmail: {
                            address: info.selectionText.trim(),
                            name: info.selectionText.trim().split('@')[0],
                            category: 'other'
                        }
                    });
                    if (chrome.sidePanel && chrome.sidePanel.open) {
                        chrome.sidePanel.open({ tabId: tab.id });
                    }
                }
                break;

            case 'openEmailSidebar':
                // Open sidebar for context menu
                const tabId = tab.id;
                console.log('Opening sidebar from context menu for tab:', tabId);
                
                if (chrome.sidePanel && chrome.sidePanel.open) {
                    chrome.sidePanel.open({ tabId });
                    console.log('Successfully opened sidebar from context menu');
                } else {
                    console.error('chrome.sidePanel.open not available');
                }
                break;
        }
    });
} else {
    console.log('chrome.contextMenus.onClicked not available');
}

// Handle keyboard shortcuts
if (typeof chrome.commands !== 'undefined' && chrome.commands.onCommand) {
    chrome.commands.onCommand.addListener((command) => {
        switch (command) {
            case 'open-sidebar':
                if (chrome.tabs && chrome.tabs.query) {
                    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
                        if (tabs[0]) {
                            const tabId = tabs[0].id;
                            
                            // Always try to open the sidebar
                            console.log('Opening sidebar from keyboard shortcut for tab:', tabId);
                            if (chrome.sidePanel && chrome.sidePanel.open) {
                                chrome.sidePanel.open({ tabId });
                                console.log('Successfully opened sidebar from keyboard shortcut');
                            } else {
                                console.error('chrome.sidePanel.open not available');
                            }
                        }
                    });
                }
                break;
        }
    });
} else {
    console.log('chrome.commands.onCommand not available');
}

// Debug function to help troubleshoot issues
function debugExtension() {
    console.log('=== EXTENSION DEBUG INFO ===');
    console.log('Chrome APIs available:', {
        action: !!chrome.action,
        sidePanel: !!chrome.sidePanel,
        sidePanelOpen: !!(chrome.sidePanel && chrome.sidePanel.open),
        runtime: !!chrome.runtime,
        tabs: !!chrome.tabs
    });
    console.log('Extension ID:', chrome.runtime.id);
    console.log('Manifest version:', chrome.runtime.getManifest().manifest_version);
    console.log('Note: Extension always opens sidebar, user closes with X button');
    console.log('============================');
}

// Make debug function available globally
if (typeof chrome !== 'undefined' && chrome.runtime) {
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
        if (request.action === 'debug') {
            debugExtension();
            sendResponse({ success: true });
        }
    });
}

console.log('Form Filler Helper background script loaded successfully');
console.log('Debug function available - call debugExtension() in console or send message {action: "debug"}');