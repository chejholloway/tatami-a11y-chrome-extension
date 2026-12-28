/**
 * Callback used to respond to a chrome runtime message sender.
 */
export type SendResponse = (response?: unknown) => void;

/**
 * A request from an extension page. Popups have no `sender.tab`, so they name
 * the tab they are about.
 */
export interface RuntimeMessage {
  type: string;
  tabId?: number;
  selector?: string;
}

const errorMessage = (error: unknown): string =>
  error instanceof Error ? error.message : String(error);

const INJECTED_FILES: Record<string, string> = {
  INJECT_SCANNER: "scanner.js",
  INJECT_AUDIT_PANEL: "audit-panel.js",
  ENSURE_CONTENT_SCRIPT: "content.js",
};

async function injectFile(tabId: number, file: string): Promise<void> {
  await chrome.scripting.executeScript({ target: { tabId }, files: [file] });
}

/** Starts capturing console warnings in the page and returns those seen so far. */
async function readWarnings(tabId: number): Promise<unknown> {
  await chrome.scripting.executeScript({
    target: { tabId },
    files: ["page-warnings.js"],
    world: "MAIN",
  });
  const [injection] = await chrome.scripting.executeScript({
    target: { tabId },
    world: "MAIN",
    func: () => window.__tatamiA11yWarnings__?.() ?? [],
  });
  return injection?.result ?? [];
}

function forwardToContentScript(
  tabId: number,
  message: RuntimeMessage,
  sendResponse: SendResponse,
): void {
  chrome.tabs.sendMessage(tabId, message, (response) => {
    if (chrome.runtime.lastError) {
      sendResponse({ success: false, error: chrome.runtime.lastError.message });
    } else {
      sendResponse(response);
    }
  });
}

/**
 * Dispatches incoming extension messages to the appropriate handler:
 * injects scripts into the target tab, reads captured warnings, or forwards
 * scan and inspect requests to the content script.
 *
 * Must stay synchronous: Chrome only keeps the response channel open when the
 * listener returns the literal `true`, not a promise.
 *
 * @param message - The runtime message, expected to carry a `type` field.
 * @param sender - The sender of the message.
 * @param sendResponse - Callback used to respond to the sender.
 * @returns Whether a response will be sent asynchronously.
 */
export function handleRuntimeMessage(
  message: RuntimeMessage,
  sender: chrome.runtime.MessageSender,
  sendResponse: SendResponse,
): boolean {
  const file = INJECTED_FILES[message.type];
  if (!file && !["GET_SCAN_RESULTS", "GET_WARNINGS", "INSPECT_ELEMENT"].includes(message.type)) {
    return false;
  }

  const tabId = message.tabId ?? sender.tab?.id;
  if (!tabId) {
    sendResponse({ success: false, error: "No tab ID" });
    return false;
  }

  if (file) {
    injectFile(tabId, file).then(
      () => sendResponse({ success: true }),
      (error) => sendResponse({ success: false, error: errorMessage(error) }),
    );
  } else if (message.type === "GET_WARNINGS") {
    readWarnings(tabId).then(
      (warnings) => sendResponse({ success: true, warnings }),
      (error) => sendResponse({ success: false, error: errorMessage(error) }),
    );
  } else if (message.type === "INSPECT_ELEMENT") {
    forwardToContentScript(tabId, { type: message.type, selector: message.selector }, sendResponse);
  } else {
    forwardToContentScript(tabId, { type: message.type }, sendResponse);
  }
  return true;
}

chrome.runtime.onMessage.addListener(handleRuntimeMessage);
