import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { resetChromeMocks } from "./setup";

// Mock tatami-a11y primitives
vi.mock("tatami-a11y", () => ({
  announce: vi.fn(),
  checkReducedMotion: vi.fn(() => false),
  onReducedMotionChange: vi.fn((_callback) => () => {}),
}));

describe("Popup Unit Tests", () => {
  let container: HTMLElement;
  let componentList: HTMLElement;
  let emptyState: HTMLElement;
  let warningList: HTMLElement;
  let statusEl: HTMLElement;

  beforeEach(() => {
    resetChromeMocks();
    vi.resetModules();

    // Create popup DOM structure
    container = document.createElement("div");
    container.innerHTML = `
      <header>
        <div class="logo">TA</div>
        <h1>tatami-a11y Audit</h1>
        <span class="status" id="status">Ready</span>
      </header>
      <main>
        <div class="section">
          <div class="section-title">Components Found</div>
          <div class="component-list" id="componentList">
            <div class="empty-state" id="emptyState">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>
              </svg>
              <div>No tatami-a11y components detected</div>
              <div style="margin-top: 4px; font-size: 11px;">Click "Scan Page" to check again</div>
            </div>
          </div>
        </div>
        <div class="section">
          <div class="section-title">Console Warnings</div>
          <div class="component-list" id="warningList">
            <div class="empty-state">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                <path d="M12 17h.01"/>
              </svg>
              <div>No warnings intercepted</div>
            </div>
          </div>
        </div>
      </main>
      <footer>
        <a class="link-btn" href="https://tatami-a11y-storybook.surge.sh" target="_blank">Storybook</a>
        <a class="link-btn" href="https://tatami-a11y-docs.surge.sh" target="_blank">Docs</a>
        <a class="link-btn" href="https://tatami-a11y-demo.surge.sh" target="_blank">Demo</a>
        <a class="link-btn" href="https://tatami-a11y-astro.surge.sh" target="_blank">Astro Demo</a>
      </footer>
    `;

    document.body.appendChild(container);

    componentList = document.getElementById("componentList")!;
    emptyState = document.getElementById("emptyState")!;
    warningList = document.getElementById("warningList")!;
    statusEl = document.getElementById("status")!;
  });

  afterEach(() => {
    document.body.removeChild(container);
    vi.clearAllMocks();
  });

  describe("setStatus", () => {
    it("should update status text and class", async () => {
      const { setStatus } = await import("../popup.ts");

      setStatus("Scanning...", "scanning");
      expect(statusEl.textContent).toBe("Scanning...");
      expect(statusEl.className).toBe("status scanning");

      setStatus("Ready", "ready");
      expect(statusEl.textContent).toBe("Ready");
      expect(statusEl.className).toBe("status ready");

      setStatus("Error", "error");
      expect(statusEl.textContent).toBe("Error");
      expect(statusEl.className).toBe("status error");
    });
  });

  describe("renderComponents", () => {
    it("should show empty state when no results", async () => {
      const { renderComponents } = await import("../popup.ts");

      // Set empty results
      (window as any).currentResults = [];
      (window as any).emptyState = emptyState;
      (window as any).componentList = componentList;

      renderComponents();

      expect(emptyState.style.display).toBe("block");
    });

    it("should render component with violations", async () => {
      const { renderComponents } = await import("../popup.ts");

      const mockResults = [
        {
          component: "accordion",
          selector: "#accordion",
          violations: [
            {
              id: "color-contrast",
              impact: "serious",
              description: "Contrast issue",
              help: "Fix contrast",
              helpUrl: "https://example.com",
              nodes: [{ target: ["div"], html: "<div>Text</div>" }],
            },
          ],
        },
      ];

      (window as any).currentResults = mockResults;
      (window as any).emptyState = emptyState;
      (window as any).componentList = componentList;

      renderComponents();

      expect(emptyState.style.display).toBe("none");
      expect(componentList.querySelector(".component-item")).toBeTruthy();
      expect(componentList.querySelector(".component-name")?.textContent).toBe("accordion");
      expect(componentList.querySelector(".violation-count")?.textContent).toContain("1 violation");
    });

    it("should render violation with impact badge", async () => {
      const { renderComponents } = await import("../popup.ts");

      const mockResults = [
        {
          component: "carousel",
          selector: "#carousel",
          violations: [
            {
              id: "keyboard",
              impact: "critical",
              description: "Keyboard issue",
              help: "Fix keyboard",
              helpUrl: "https://example.com",
              nodes: [],
            },
            {
              id: "label",
              impact: "moderate",
              description: "Label issue",
              help: "Fix label",
              helpUrl: "https://example.com",
              nodes: [],
            },
          ],
        },
      ];

      (window as any).currentResults = mockResults;
      (window as any).emptyState = emptyState;
      (window as any).componentList = componentList;

      renderComponents();

      const badges = componentList.querySelectorAll(".impact-badge");
      expect(badges).toHaveLength(2);
      expect(badges[0].classList.contains("critical")).toBe(true);
      expect(badges[1].classList.contains("moderate")).toBe(true);
    });

    it("should include copy-fix and inspect buttons", async () => {
      const { renderComponents } = await import("../popup.ts");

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
              helpUrl: "https://example.com",
              nodes: [],
            },
          ],
        },
      ];

      (window as any).currentResults = mockResults;
      (window as any).emptyState = emptyState;
      (window as any).componentList = componentList;

      renderComponents();

      expect(componentList.querySelector(".copy-fix")).toBeTruthy();
      expect(componentList.querySelector(".inspect-el")).toBeTruthy();
      expect(componentList.querySelector(".btn-ghost")).toBeTruthy();
    });
  });

  describe("renderWarnings", () => {
    it("should show empty state when no warnings", async () => {
      const { renderWarnings } = await import("../popup.ts");

      (window as any).currentWarnings = [];
      (window as any).warningList = warningList;

      renderWarnings();

      expect(warningList.querySelector(".empty-state")).toBeTruthy();
    });

    it("should render warning with timestamp", async () => {
      const { renderWarnings } = await import("../popup.ts");

      const mockWarnings = [
        {
          message: "tatami-a11y: focus-trap issue",
          source: "content.ts:42",
          timestamp: Date.now(),
        },
      ];

      (window as any).currentWarnings = mockWarnings;
      (window as any).warningList = warningList;

      renderWarnings();

      expect(warningList.querySelector(".component-item")).toBeTruthy();
      expect(warningList.querySelector(".violation-count")?.textContent).toMatch(/\d{1,2}:\d{2}/);
    });
  });

  describe("escapeHtml", () => {
    it("should escape HTML characters", async () => {
      const { escapeHtml } = await import("../popup.ts");

      const amp = ["&", "amp;"].join("");
      const lt = ["&", "lt;"].join("");
      const gt = ["&", "gt;"].join("");
      const quot = ["&", "quot;"].join("");
      const apos = ["&", "#39;"].join("");

      expect(escapeHtml("<script>")).toBe(`${lt}script${gt}`);
      expect(escapeHtml('"quoted"')).toBe(`${quot}quoted${quot}`);
      expect(escapeHtml("'single'")).toBe(`${apos}single${apos}`);
      expect(escapeHtml("Tom & Jerry")).toBe(`Tom ${amp} Jerry`);
    });
  });

  describe("copyFixSnippet", () => {
    it("should copy snippet to clipboard", async () => {
      const { copyFixSnippet } = await import("../popup.ts");

      const writeTextMock = vi.fn().mockResolvedValue(undefined);
      Object.defineProperty(navigator, "clipboard", {
        value: { writeText: writeTextMock },
        configurable: true,
      });

      const violation = {
        id: "color-contrast",
        impact: "serious",
        description: "Contrast issue",
        help: "Fix contrast",
        helpUrl: "https://example.com",
        nodes: [{ target: ["div"], html: "<div>Text</div>" }],
      };

      await copyFixSnippet(violation);

      expect(navigator.clipboard.writeText).toHaveBeenCalled();
      const snippet = (navigator.clipboard.writeText as vi.Mock).mock.calls[0][0];
      expect(snippet).toContain("color-contrast");
    });
  });

  describe("generateFixSnippet", () => {
    it("should generate snippet for known violation", async () => {
      const { generateFixSnippet } = await import("../popup.ts");

      const violation = {
        id: "color-contrast",
        impact: "serious",
        description: "Contrast issue",
        help: "Fix contrast",
        helpUrl: "https://example.com",
        nodes: [{ target: ["div"], html: "<div>Text</div>" }],
      };

      const snippet = generateFixSnippet(violation);
      expect(snippet).toContain("color-contrast");
      expect(snippet).toContain("4.5:1");
    });

    it("should generate fallback for unknown violation", async () => {
      const { generateFixSnippet } = await import("../popup.ts");

      const violation = {
        id: "unknown-rule",
        impact: "minor",
        description: "Unknown",
        help: "Unknown help",
        helpUrl: "https://example.com",
        nodes: [],
      };

      const snippet = generateFixSnippet(violation);
      expect(snippet).toContain("unknown-rule");
      expect(snippet).toContain("TODO");
    });
  });

  describe("inspectElement", () => {
    it("should send INSPECT_ELEMENT message and close window", async () => {
      const { inspectElement } = await import("../popup.ts");

      chrome.runtime.sendMessage = vi.fn();
      window.close = vi.fn();

      inspectElement("#test-selector");

      expect(chrome.runtime.sendMessage).toHaveBeenCalledWith({
        type: "INSPECT_ELEMENT",
        selector: "#test-selector",
      });
      expect(window.close).toHaveBeenCalled();
    });
  });

  describe("WARNING_INTERCEPTED message handling", () => {
    it("should add warning to list and re-render", async () => {
      await import("../popup.ts");

      const mockWarning = {
        message: "tatami-a11y: test",
        source: "test.ts:1",
        timestamp: Date.now(),
      };

      (window as any).currentWarnings = [];
      (window as any).warningList = warningList;

      // Simulate message
      chrome.runtime.onMessage.listeners[0]?.({
        type: "WARNING_INTERCEPTED",
        warning: mockWarning,
      });

      expect((window as any).currentWarnings).toHaveLength(1);
    });

    it("should limit warnings to 50", async () => {
      await import("../popup.ts");

      (window as any).currentWarnings = Array(51).fill({
        message: "test",
        source: "test",
        timestamp: Date.now(),
      });
      (window as any).warningList = warningList;

      chrome.runtime.onMessage.listeners[0]?.({
        type: "WARNING_INTERCEPTED",
        warning: { message: "new", source: "test", timestamp: Date.now() },
      });

      expect((window as any).currentWarnings.length).toBeLessThanOrEqual(50);
    });
  });

  describe("DOMContentLoaded initialization", () => {
    it("should call triggerScan on DOMContentLoaded", async () => {
      await import("../popup.ts");

      chrome.runtime.sendMessage.mockClear();

      document.dispatchEvent(new Event("DOMContentLoaded"));

      await vi.waitFor(() => {
        expect(chrome.runtime.sendMessage).toHaveBeenCalled();
      });
    });

    it("should observe DOM mutations for new components", async () => {
      await import("../popup.ts");

      (window as any).currentResults = [];

      document.dispatchEvent(new Event("DOMContentLoaded"));

      // Wait for the initial scan to flush before checking the observer
      await vi.waitFor(() => {
        expect(chrome.runtime.sendMessage).toHaveBeenCalled();
      });
      chrome.runtime.sendMessage.mockClear();

      // Add a component
      const component = document.createElement("div");
      component.setAttribute("data-tatami-component", "accordion");
      document.body.appendChild(component);

      // MutationObserver should trigger scan
      await vi.waitFor(() => {
        expect(chrome.runtime.sendMessage).toHaveBeenCalled();
      });

      component.remove();
    });
  });
});
