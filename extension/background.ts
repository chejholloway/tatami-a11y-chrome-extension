type SendResponse = (response?: unknown) => void;

const handleInjection = (fileName: string) => async (tabId: number): Promise<{ success: boolean; error?: string }> => {
  try {
    await chrome.scripting.executeScript({ target: { tabId }, files: [fileName] });
    return { success: true };
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : String(error) };
  }
};

const injectScript = (fileName: string) => async (_message: unknown, sender: chrome.runtime.MessageSender, sendResponse: SendResponse): Promise<boolean> => {
  const tabId = sender.tab?.id;
  if (!tabId) {
    sendResponse({ success: false, error: 'No tab ID' });
    return false;
  }
  handleInjection(fileName)(tabId).then(sendResponse);
  return true;
};

export function handleRuntimeMessage(message: { type: string }, sender: chrome.runtime.MessageSender, sendResponse: SendResponse): boolean | Promise<boolean> {
  switch (message.type) {
    case 'INJECT_SCANNER':
    case 'INJECT_AUDIT_PANEL':
    case 'ENSURE_CONTENT_SCRIPT': {
      const fileName = message.type === 'INJECT_SCANNER' ? 'scanner.js' : message.type === 'INJECT_AUDIT_PANEL' ? 'audit-panel.js' : 'content.js';
      return injectScript(fileName)(message, sender, sendResponse);
    }
    case 'GET_SCAN_RESULTS': {
      const tabId = sender.tab?.id;
      if (!tabId) {
        sendResponse({ success: false, error: 'No tab ID' });
        return false;
      }
      chrome.tabs.sendMessage(tabId, { type: 'GET_SCAN_RESULTS' }, (response) => {
        if (chrome.runtime.lastError) {
          sendResponse({ success: false, error: chrome.runtime.lastError?.message });
        } else {
          sendResponse(response);
        }
      });
      return true;
    }
    default:
      return false;
  }
}

chrome.runtime.onMessage.addListener(handleRuntimeMessage);

// Removed action.onClicked since popup handles injection
