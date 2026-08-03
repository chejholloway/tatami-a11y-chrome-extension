import { describe, it, expect, beforeEach, vi, afterEach } from "vitest";

// Mock tatami-a11y primitives
vi.mock("tatami-a11y", () => ({
  activateFocusTrap: vi.fn(),
  deactivateFocusTrap: vi.fn(),
  pushFocusStack: vi.fn(),
  popFocusStack: vi.fn(),
  announce: vi.fn(),
  checkReducedMotion: vi.fn(() => false),
  onReducedMotionChange: vi.fn((_callback) => () => {}),
  createRovingTabindex: vi.fn(() => () => {}),
}));

describe("Audit Panel Unit Tests", () => {
  let container: HTMLElement;
  let mockOnInspect: vi.Mock;
  let mockOnCopyFix: vi.Mock;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    mockOnInspect = vi.fn();
    mockOnCopyFix = vi.fn();

    vi.resetModules();
  });

  afterEach(() => {
    document.body.removeChild(container);
    vi.clearAllMocks();
  });

  it("should render empty state when no results", async () => {
    const { AuditPanel } = await import("../audit-panel.ts");
    const panel = new AuditPanel({
      container,
      onInspect: mockOnInspect,
      onCopyFix: mockOnCopyFix,
    });

    panel.setResults([]);

    expect(container.querySelector(".audit-empty")).toBeTruthy();
    expect(container.querySelector(".audit-empty p")?.textContent).toContain(
      "No tatami-a11y components found",
    );
    expect(container.querySelector("#rescanBtn")).toBeTruthy();
  });

  it("should render component with violations", async () => {
    const { AuditPanel } = await import("../audit-panel.ts");
    const panel = new AuditPanel({
      container,
      onInspect: mockOnInspect,
      onCopyFix: mockOnCopyFix,
    });

    const results = [
      {
        component: "accordion",
        selector: "#accordion",
        violations: [
          {
            id: "color-contrast",
            impact: "serious",
            description: "Ensure sufficient contrast",
            help: "Fix contrast ratio",
            helpUrl: "https://example.com/contrast",
            nodes: [{ target: ["div"], html: "<div>Text</div>" }],
          },
        ],
      },
    ];

    panel.setResults(results);

    const componentEl = container.querySelector(".audit-component");
    expect(componentEl).toBeTruthy();
    expect(componentEl?.querySelector(".audit-component-name")?.textContent).toBe("accordion");
    expect(componentEl?.querySelector(".audit-violation-count")?.textContent).toContain(
      "1 violation",
    );
  });

  it("should render multiple violations for a component", async () => {
    const { AuditPanel } = await import("../audit-panel.ts");
    const panel = new AuditPanel({
      container,
      onInspect: mockOnInspect,
      onCopyFix: mockOnCopyFix,
    });

    const results = [
      {
        component: "carousel",
        selector: "#carousel",
        violations: [
          {
            id: "color-contrast",
            impact: "serious",
            description: "Contrast issue",
            help: "Fix contrast",
            helpUrl: "https://example.com",
            nodes: [{ target: ["div"], html: "<div>Text</div>" }],
          },
          {
            id: "keyboard",
            impact: "critical",
            description: "Keyboard navigation missing",
            help: "Add keyboard support",
            helpUrl: "https://example.com/keyboard",
            nodes: [{ target: ["button"], html: "<button>Next</button>" }],
          },
        ],
      },
    ];

    panel.setResults(results);

    const violations = container.querySelectorAll(".audit-violation");
    expect(violations).toHaveLength(2);
  });

  it("should show correct impact badge class", async () => {
    const { AuditPanel } = await import("../audit-panel.ts");
    const panel = new AuditPanel({
      container,
      onInspect: mockOnInspect,
      onCopyFix: mockOnCopyFix,
    });

    const results = [
      {
        component: "accordion",
        selector: "#accordion",
        violations: [
          {
            id: "color-contrast",
            impact: "critical",
            description: "",
            help: "",
            helpUrl: "",
            nodes: [],
          },
          { id: "keyboard", impact: "serious", description: "", help: "", helpUrl: "", nodes: [] },
          { id: "label", impact: "moderate", description: "", help: "", helpUrl: "", nodes: [] },
          { id: "region", impact: "minor", description: "", help: "", helpUrl: "", nodes: [] },
        ],
      },
    ];

    panel.setResults(results);

    const badges = container.querySelectorAll(".audit-impact-badge");
    expect(badges[0].classList.contains("critical")).toBe(true);
    expect(badges[1].classList.contains("serious")).toBe(true);
    expect(badges[2].classList.contains("moderate")).toBe(true);
    expect(badges[3].classList.contains("minor")).toBe(true);
  });

  it("should call onCopyFix when copy-fix button clicked", async () => {
    const { AuditPanel } = await import("../audit-panel.ts");
    const panel = new AuditPanel({
      container,
      onInspect: mockOnInspect,
      onCopyFix: mockOnCopyFix,
    });

    const results = [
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

    panel.setResults(results);

    const copyBtn = container.querySelector(".copy-fix") as HTMLButtonElement;
    expect(copyBtn).toBeTruthy();

    copyBtn.click();

    expect(mockOnCopyFix).toHaveBeenCalled();
    const snippet = mockOnCopyFix.mock.calls[0][0];
    expect(snippet).toContain("color-contrast");
    expect(snippet).toContain("contrast");
  });

  it("should call onInspect when inspect button clicked", async () => {
    const { AuditPanel } = await import("../audit-panel.ts");
    const panel = new AuditPanel({
      container,
      onInspect: mockOnInspect,
      onCopyFix: mockOnCopyFix,
    });

    const results = [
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

    panel.setResults(results);

    const inspectBtn = container.querySelector(".inspect") as HTMLButtonElement;
    expect(inspectBtn).toBeTruthy();

    inspectBtn.click();

    expect(mockOnInspect).toHaveBeenCalledWith("#accordion");
  });

  it("should render WCAG reference link", async () => {
    const { AuditPanel } = await import("../audit-panel.ts");
    const panel = new AuditPanel({
      container,
      onInspect: mockOnInspect,
      onCopyFix: mockOnCopyFix,
    });

    const results = [
      {
        component: "accordion",
        selector: "#accordion",
        violations: [
          {
            id: "color-contrast",
            impact: "serious",
            description: "Contrast issue",
            help: "Fix contrast",
            helpUrl: "https://example.com/wcag",
            nodes: [{ target: ["div"], html: "<div>Text</div>" }],
          },
        ],
      },
    ];

    panel.setResults(results);

    const wcagLink = container.querySelector(".audit-btn-link") as HTMLAnchorElement;
    expect(wcagLink).toBeTruthy();
    expect(wcagLink.href).toBe("https://example.com/wcag");
    expect(wcagLink.target).toBe("_blank");
  });

  it("should update when setResults called again", async () => {
    const { AuditPanel } = await import("../audit-panel.ts");
    const panel = new AuditPanel({
      container,
      onInspect: mockOnInspect,
      onCopyFix: mockOnCopyFix,
    });

    // First with results
    panel.setResults([
      {
        component: "accordion",
        selector: "#accordion",
        violations: [
          {
            id: "color-contrast",
            impact: "serious",
            description: "",
            help: "",
            helpUrl: "",
            nodes: [],
          },
        ],
      },
    ]);

    expect(container.querySelectorAll(".audit-component")).toHaveLength(1);

    // Then empty
    panel.setResults([]);

    expect(container.querySelector(".audit-empty")).toBeTruthy();
  });

  it("should show rescan button in empty state", async () => {
    const { AuditPanel } = await import("../audit-panel.ts");
    const panel = new AuditPanel({
      container,
      onInspect: mockOnInspect,
      onCopyFix: mockOnCopyFix,
    });

    panel.setResults([]);

    const rescanBtn = container.querySelector("#rescanBtn") as HTMLButtonElement;
    expect(rescanBtn).toBeTruthy();

    // Click should dispatch rescan event
    const dispatchEventSpy = vi.spyOn(window, "dispatchEvent");
    rescanBtn.click();

    expect(dispatchEventSpy).toHaveBeenCalledWith(
      expect.objectContaining({ type: "tatami-a11y:rescan" }),
    );
  });

  it("should handle component with no violations", async () => {
    const { AuditPanel } = await import("../audit-panel.ts");
    const panel = new AuditPanel({
      container,
      onInspect: mockOnInspect,
      onCopyFix: mockOnCopyFix,
    });

    const results = [
      {
        component: "tooltip",
        selector: "#tooltip",
        violations: [],
      },
    ];

    panel.setResults(results);

    const componentEl = container.querySelector(".audit-component");
    expect(componentEl).toBeTruthy();
    expect(componentEl?.querySelector(".audit-violation-count")?.textContent).toContain(
      "0 violations",
    );
    expect(componentEl?.querySelector(".audit-violations")).toBeFalsy();
  });

  it("should escape HTML in violation descriptions", async () => {
    const { AuditPanel } = await import("../audit-panel.ts");
    const panel = new AuditPanel({
      container,
      onInspect: mockOnInspect,
      onCopyFix: mockOnCopyFix,
    });

    const results = [
      {
        component: "accordion",
        selector: "#accordion",
        violations: [
          {
            id: "xss-test",
            impact: "serious",
            description: "<script>alert(1)</script>",
            help: "<img src=x onerror=alert(1)>",
            helpUrl: "https://example.com",
            nodes: [{ target: ["div"], html: "<div>Text</div>" }],
          },
        ],
      },
    ];

    panel.setResults(results);

    const titleEl = container.querySelector(".audit-violation-title");
    // HTML escaping must prevent a live <script> element from being created
    expect(titleEl?.querySelector("script")).toBeNull();
    // The escaped text is preserved as raw text content
    expect(titleEl?.textContent).toContain("<script>alert(1)</script>");
    expect(container.querySelector(".audit-violation-help script")).toBeNull();
  });
});
