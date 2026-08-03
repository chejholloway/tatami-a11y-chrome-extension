chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'INJECT_SCANNER') {
    const tabId = sender.tab?.id;
    if (!tabId) {
      sendResponse({ success: false, error: 'No tab ID' });
      return;
    }

    chrome.scripting.executeScript({
      target: { tabId },
      files: ['scanner.js'],
    }).then(() => {
      sendResponse({ success: true });
    }).catch((err) => {
      sendResponse({ success: false, error: err.message });
    });

    return true; // async response
  }

  if (message.type === 'INJECT_AUDIT_PANEL') {
    const tabId = sender.tab?.id;
    if (!tabId) {
      sendResponse({ success: false, error: 'No tab ID' });
      return;
    }

    chrome.scripting.executeScript({
      target: { tabId },
      files: ['audit-panel.js'],
    }).then(() => {
      sendResponse({ success: true });
    }).catch((err) => {
      sendResponse({ success: false, error: err.message });
    });

    return true;
  }

  if (message.type === 'ENSURE_CONTENT_SCRIPT') {
    const tabId = sender.tab?.id;
    if (!tabId) {
      sendResponse({ success: false, error: 'No tab ID' });
      return;
    }

    chrome.scripting.executeScript({
      target: { tabId },
      files: ['content.js'],
    }).then(() => {
      sendResponse({ success: true });
    }).catch((err) => {
      sendResponse({ success: false, error: err.message });
    });

    return true;
  }

  if (message.type === 'GET_SCAN_RESULTS') {
    const tabId = sender.tab?.id;
    if (!tabId) {
      sendResponse({ success: false, error: 'No tab ID' });
      return;
    }

    chrome.tabs.sendMessage(tabId, { type: 'GET_SCAN_RESULTS' }, (response) => {
      if (chrome.runtime.lastError) {
        sendResponse({ success: false, error: chrome.runtime.lastError.message });
      } else {
        sendResponse(response);
      }
    });

    return true;
  }
});

// Removed action.onClicked since popup handles injection