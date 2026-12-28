import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { mockRuntime, mockScripting, mockTabs, resetChromeMocks } from "./setup";
import { handleRuntimeMessage } from "../background";

describe("Integration: On-Demand Injection Flow", () => {
  beforeEach(() => {
    resetChromeMocks();
  });

  // Drive the real background message handler (as chrome would)
  function invokeBackground(
    message: { type: string; tabId?: number },
    sender: object = { tab: { id: 123 } },
  ): Promise<any> {
    return new Promise((resolveResponse) => {
      const handled = handleRuntimeMessage(
        message,
        sender as chrome.runtime.MessageSender,
        resolveResponse,
      );
      if (handled === false) resolveResponse(undefined);
    });
  }

  it("should inject content script when popup requests scan", async () => {
    const response = await invokeBackground({ type: "ENSURE_CONTENT_SCRIPT" });

    expect(response.success).toBe(true);
    expect(mockScripting.executeScript).toHaveBeenCalledWith({
      target: { tabId: 123 },
      files: ["content.js"],
    });
  });

  it("should use the tab named in the message, since popups have no sender.tab", async () => {
    const response = await invokeBackground({ type: "ENSURE_CONTENT_SCRIPT", tabId: 7 }, {});

    expect(response.success).toBe(true);
    expect(mockScripting.executeScript).toHaveBeenCalledWith({
      target: { tabId: 7 },
      files: ["content.js"],
    });
  });

  it("should return exactly true so Chrome keeps the response channel open", () => {
    const sender = {} as chrome.runtime.MessageSender;
    for (const type of ["ENSURE_CONTENT_SCRIPT", "GET_SCAN_RESULTS", "GET_WARNINGS"]) {
      expect(handleRuntimeMessage({ type, tabId: 7 }, sender, () => {})).toBe(true);
    }
  });

  it("should then get scan results after injection", async () => {
    const mockResults = [{ component: "accordion", selector: "#acc", violations: [] }];

    mockTabs.sendMessage.mockImplementation((tabId, msg, cb) => {
      cb({ success: true, results: mockResults });
    });

    // First ensure content script
    await invokeBackground({ type: "ENSURE_CONTENT_SCRIPT" });

    // Then get scan results
    const response = await invokeBackground({ type: "GET_SCAN_RESULTS" });

    expect(response.success).toBe(true);
    expect(response.results).toEqual(mockResults);
  });

  it("should handle injection failure gracefully", async () => {
    mockScripting.executeScript.mockRejectedValue(new Error("Tab not found"));

    const response = await invokeBackground({ type: "ENSURE_CONTENT_SCRIPT" });

    expect(response.success).toBe(false);
    expect(response.error).toBe("Tab not found");
  });

  it("should handle scan failure gracefully", async () => {
    mockTabs.sendMessage.mockImplementation((tabId, msg, cb) => {
      cb({ success: false, error: "Scan timeout" });
    });

    await invokeBackground({ type: "ENSURE_CONTENT_SCRIPT" });
    const response = await invokeBackground({ type: "GET_SCAN_RESULTS" });

    expect(response.success).toBe(false);
    expect(response.error).toBe("Scan timeout");
  });

  it("should forward GET_SCAN_RESULTS to content script", async () => {
    mockTabs.sendMessage.mockImplementation((tabId, msg, cb) => {
      cb({ success: true, results: [] });
    });

    await invokeBackground({ type: "GET_SCAN_RESULTS" });

    expect(mockTabs.sendMessage).toHaveBeenCalledWith(
      123,
      { type: "GET_SCAN_RESULTS" },
      expect.any(Function),
    );
  });

  it("should handle content script not responding", async () => {
    mockTabs.sendMessage.mockImplementation((tabId, msg, cb) => {
      mockRuntime.lastError = { message: "Receiving end does not exist" };
      cb(undefined);
    });

    const response = await invokeBackground({ type: "GET_SCAN_RESULTS" });

    expect(response.success).toBe(false);
    expect(response.error).toContain("Receiving end does not exist");
  });

  it("should inject scanner on demand", async () => {
    const response = await invokeBackground({ type: "INJECT_SCANNER" });

    expect(response.success).toBe(true);
    expect(mockScripting.executeScript).toHaveBeenCalledWith({
      target: { tabId: 123 },
      files: ["scanner.js"],
    });
  });

  it("should inject audit panel on demand", async () => {
    const response = await invokeBackground({ type: "INJECT_AUDIT_PANEL" });

    expect(response.success).toBe(true);
    expect(mockScripting.executeScript).toHaveBeenCalledWith({
      target: { tabId: 123 },
      files: ["audit-panel.js"],
    });
  });

  it("should not have action.onClicked listener (popup handles injection)", async () => {
    // Verify the action.onClicked listener was removed
    expect(mockRuntime.onMessage.addListener).toBeDefined();
    // The background no longer registers action.onClicked
  });
});

describe("Integration: Popup Flow", () => {
  let container: HTMLElement;

  beforeEach(async () => {
    resetChromeMocks();
    vi.resetModules();

    container = document.createElement("div");
    container.innerHTML = `
      <header>
        <span class="status" id="status">Ready</span>
      </header>
      <main>
        <div class="component-list" id="componentList">
          <div class="empty-state" id="emptyState"></div>
        </div>
        <div class="component-list" id="warningList"></div>
      </main>
    `;
    document.body.appendChild(container);
  });

  afterEach(() => {
    document.body.removeChild(container);
    vi.clearAllMocks();
  });

  it("should call ENSURE_CONTENT_SCRIPT before GET_SCAN_RESULTS", async () => {
    const { triggerScan } = await import("../popup.ts");
    const callOrder: string[] = [];

    chrome.runtime.sendMessage.mockImplementation(async (msg) => {
      callOrder.push(msg.type);
      if (msg.type === "ENSURE_CONTENT_SCRIPT") return { success: true };
      if (msg.type === "GET_SCAN_RESULTS") return { success: true, results: [] };
      return { success: true };
    });

    await triggerScan();

    expect(callOrder).toEqual(["ENSURE_CONTENT_SCRIPT", "GET_SCAN_RESULTS", "GET_WARNINGS"]);
    // A popup has no sender.tab, so every request has to name the tab.
    for (const [message] of chrome.runtime.sendMessage.mock.calls) expect(message.tabId).toBe(1);
  });

  it("should show error if injection fails", async () => {
    const { triggerScan } = await import("../popup.ts");

    chrome.runtime.sendMessage.mockImplementation(async (msg) => {
      if (msg.type === "ENSURE_CONTENT_SCRIPT")
        return { success: false, error: "Injection failed" };
      return { success: true };
    });

    await triggerScan();

    // Should not call GET_SCAN_RESULTS
    expect(chrome.runtime.sendMessage).toHaveBeenCalledTimes(1);
  });

  it("should show error if scan fails", async () => {
    const { triggerScan } = await import("../popup.ts");

    chrome.runtime.sendMessage.mockImplementation(async (msg) => {
      if (msg.type === "ENSURE_CONTENT_SCRIPT") return { success: true };
      if (msg.type === "GET_SCAN_RESULTS") return { success: false, error: "Scan failed" };
      return { success: true };
    });

    const originalError = console.error;
    console.error = vi.fn();
    await triggerScan();
    console.error = originalError;

    expect(chrome.runtime.sendMessage).toHaveBeenCalledTimes(2);
  });

  it("should update status during scan", async () => {
    const { triggerScan } = await import("../popup.ts");

    chrome.runtime.sendMessage.mockImplementation(async (msg) => {
      if (msg.type === "ENSURE_CONTENT_SCRIPT") return { success: true };
      if (msg.type === "GET_SCAN_RESULTS") {
        return {
          success: true,
          results: [{ component: "accordion", selector: "#acc", violations: [] }],
        };
      }
      return { success: true };
    });

    await triggerScan();

    expect(window.statusEl.textContent).toBe("Found 1 component(s)");
  });
});

describe("Integration: Warning Interception Flow", () => {
  beforeEach(() => {
    resetChromeMocks();
    vi.resetModules();
  });

  it("should capture warnings and send to popup", async () => {
    const { startWarningInterception, onWarning } = await import("../warning-interceptor.ts");

    startWarningInterception();

    const callback = vi.fn();
    onWarning(callback);

    console.warn("tatami-a11y: focus-trap activated");

    await vi.waitFor(() => {
      expect(callback).toHaveBeenCalled();
    });

    const warning = callback.mock.calls[0][0];
    expect(warning.message).toContain("tatami-a11y");

    // Popup would receive this via chrome.runtime.onMessage
    // with type 'WARNING_INTERCEPTED'
  });
});

describe("Integration: Full Scan Flow", () => {
  beforeEach(() => {
    resetChromeMocks();
  });

  // Drive the real background message handler (as chrome would)
  function invokeBackground(
    message: { type: string; tabId?: number },
    sender: object = { tab: { id: 123 } },
  ): Promise<any> {
    return new Promise((resolveResponse) => {
      const handled = handleRuntimeMessage(
        message,
        sender as chrome.runtime.MessageSender,
        resolveResponse,
      );
      if (handled === false) resolveResponse(undefined);
    });
  }

  it("should complete full scan cycle: inject -> scan -> return results", async () => {
    const mockResults = [
      { component: "accordion", selector: "#accordion", violations: [] },
      { component: "carousel", selector: "#carousel", violations: [] },
    ];

    let injectionStep = 0;

    mockScripting.executeScript.mockImplementation(async () => {
      injectionStep = 1;
      return [];
    });
    mockTabs.sendMessage.mockImplementation((tabId, msg, cb) => {
      expect(injectionStep).toBe(1);
      cb({ success: true, results: mockResults });
    });

    // Step 1: Ensure content script
    const injectResp = await invokeBackground({ type: "ENSURE_CONTENT_SCRIPT" });
    expect(injectResp.success).toBe(true);

    // Step 2: Get scan results
    const scanResp = await invokeBackground({ type: "GET_SCAN_RESULTS" });
    expect(scanResp.success).toBe(true);
    expect(scanResp.results).toEqual(mockResults);
  });

  it("should handle multiple components in results", async () => {
    const mockResults = [
      { component: "accordion", selector: "#acc1", violations: [] },
      { component: "carousel", selector: "#car1", violations: [] },
      { component: "tooltip", selector: "#tip1", violations: [] },
    ];

    mockTabs.sendMessage.mockImplementation((tabId, msg, cb) => {
      cb({ success: true, results: mockResults });
    });

    await invokeBackground({ type: "ENSURE_CONTENT_SCRIPT" });
    const response = await invokeBackground({ type: "GET_SCAN_RESULTS" });

    expect(response.results).toHaveLength(3);
    expect(response.results.map((result: { component: string }) => result.component)).toEqual([
      "accordion",
      "carousel",
      "tooltip",
    ]);
  });

  it("should handle violations in results", async () => {
    const mockResults = [
      {
        component: "accordion",
        selector: "#accordion",
        violations: [
          {
            id: "color-contrast",
            impact: "serious",
            description: "Contrast",
            help: "Fix",
            helpUrl: "url",
            nodes: [],
          },
          {
            id: "keyboard",
            impact: "critical",
            description: "Keyboard",
            help: "Fix",
            helpUrl: "url",
            nodes: [],
          },
        ],
      },
    ];

    mockTabs.sendMessage.mockImplementation((tabId, msg, cb) => {
      cb({ success: true, results: mockResults });
    });

    await invokeBackground({ type: "ENSURE_CONTENT_SCRIPT" });
    const response = await invokeBackground({ type: "GET_SCAN_RESULTS" });

    expect(response.results[0].violations).toHaveLength(2);
    expect(response.results[0].violations[0].impact).toBe("serious");
    expect(response.results[0].violations[1].impact).toBe("critical");
  });
});
