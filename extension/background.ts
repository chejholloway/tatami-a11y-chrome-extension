/**
 * Callback used to respond to a chrome runtime message sender.
 */
export type SendResponse = (response?: unknown) => void;

const handleInjection =
  (fileName: string) =>
  async (tabId: number): Promise<{ success: boolean; error?: string }> => {
    try {
      await chrome.scripting.executeScript({ target: { tabId }, files: [fileName] });
      return { success: true };
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : String(error) };
    }
  };

const injectScript =
  (fileName: string) =>
  async (
    _message: unknown,
    sender: chrome.runtime.MessageSender,
    sendResponse: SendResponse,
  ): Promise<boolean> => {
    const tabId = sender.tab?.id;
    if (!tabId) {
      sendResponse({ success: false, error: "No tab ID" });
      return false;
    }
    handleInjection(fileName)(tabId).then(sendResponse);
    return true;
  };

/**
 * Dispatches incoming extension messages to the appropriate handler:
 * injects scanner/audit-panel/content scripts into the sender's tab, or
 * forwards scan-result requests to the content script. Returns `true` when a
 * message channel stays open for an async response.
 *
 * @param message - The runtime message, expected to carry a `type` field.
 * @param sender - The sender of the message.
 * @param sendResponse - Callback used to respond to the sender.
 * @returns Whether the message was handled (and response may be async).
 */
export function handleRuntimeMessage(
  message: { type: string },
  sender: chrome.runtime.MessageSender,
  sendResponse: SendResponse,
): boolean | Promise<boolean> {
  switch (message.type) {
    case "INJECT_SCANNER":
    case "INJECT_AUDIT_PANEL":
    case "ENSURE_CONTENT_SCRIPT": {
      const fileName =
        message.type === "INJECT_SCANNER"
          ? "scanner.js"
          : message.type === "INJECT_AUDIT_PANEL"
            ? "audit-panel.js"
            : "content.js";
      return injectScript(fileName)(message, sender, sendResponse);
    }
    case "GET_SCAN_RESULTS": {
      const tabId = sender.tab?.id;
      if (!tabId) {
        sendResponse({ success: false, error: "No tab ID" });
        return false;
      }
      chrome.tabs.sendMessage(tabId, { type: "GET_SCAN_RESULTS" }, (response) => {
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

// Handle DevTools panel port connections
chrome.runtime.onConnect.addListener((port) => {
  if (port.name === "devtools-panel") {
    port.onMessage.addListener(async (message) => {
      if (message.type === "SCAN_REQUEST" && message.tabId) {
        try {
          // Ensure content script is injected
          await chrome.scripting.executeScript({
            target: { tabId: message.tabId },
            files: ["content.js"],
          });

          // Request scan results from content script
          chrome.tabs.sendMessage(message.tabId, { type: "GET_SCAN_RESULTS" }, (response) => {
            if (chrome.runtime.lastError) {
              port.postMessage({
                type: "SCAN_RESULTS",
                success: false,
                error: chrome.runtime.lastError?.message,
              });
            } else {
              port.postMessage({
                type: "SCAN_RESULTS",
                success: true,
                results: response?.results || [],
              });
            }
          });
        } catch (error) {
          port.postMessage({
            type: "SCAN_RESULTS",
            success: false,
            error: error instanceof Error ? error.message : String(error),
          });
        }
      }
    });
  }
});

// Removed action.onClicked since popup handles injection
