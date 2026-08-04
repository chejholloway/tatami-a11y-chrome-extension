import {
  activateFocusTrap,
  deactivateFocusTrap,
  pushFocusStack,
  popFocusStack,
  announce,
  checkReducedMotion,
  onReducedMotionChange,
} from "tatami-a11y";

/**
 * Configuration for constructing an {@link AuditPanel}. The panel is rendered
 * inside the provided container and wires optional inspect/copy-fix callbacks
 * to the extension's devtools messaging.
 */
export interface AuditPanelOptions {
  container: HTMLElement;
  onInspect?: (selector: string) => void;
  onCopyFix?: (snippet: string) => void;
}

/**
 * A single accessibility violation displayed in the audit panel.
 */
export interface Violation {
  id: string;
  impact: "critical" | "serious" | "moderate" | "minor";
  description: string;
  help: string;
  helpUrl: string;
  nodes: Array<{ target: Array<string>; html: string }>;
}

/**
 * One component's scan summary for display in the audit panel.
 */
export interface ComponentResult {
  component: string;
  selector: string;
  violations: Array<Violation>;
}

/**
 * An accessible audit-results panel for the DevTools/panel UI. Mounts into a
 * container as a focus-trapped `role="dialog"`, renders per-component
 * violations, and exposes "Copy Fix"/"Inspect" actions. Use `setResults` to
 * feed it a fresh scan and {@link AuditPanel.destroy | destroy()} to tear it
 * down, releasing the focus trap when the panel closes.
 */
export class AuditPanel {
  private container: HTMLElement;
  private onInspect?: (selector: string) => void;
  private onCopyFix?: (snippet: string) => void;
  private results: Array<ComponentResult> = [];
  private reducedMotionCleanup?: () => void;
  private rovingTabindexCleanup?: () => void;

  constructor(options: AuditPanelOptions) {
    this.container = options.container;
    this.onInspect = options.onInspect;
    this.onCopyFix = options.onCopyFix;
    this.setupReducedMotion();
    this.container.setAttribute("role", "dialog");
    this.container.setAttribute("aria-modal", "true");
    this.container.setAttribute("aria-labelledby", "audit-panel-title");
    this.render();
    pushFocusStack(this.container);
    activateFocusTrap(this.container);
  }

  /**
   * Replaces the displayed results and re-renders. Announces the change via a
   * live region when the violation count changes.
   *
   * @param results - The new per-component scan results to display.
   */
  setResults(results: Array<ComponentResult>): void {
    const previousLength = this.results.length;
    this.results = results;
    this.render();

    // Announce results update if count changed
    if (previousLength !== results.length) {
      announce(
        `Found ${results.length} component${results.length !== 1 ? "s" : ""} with violations`,
      );
    }
  }

  private setupReducedMotion(): void {
    // Initial check
    if (checkReducedMotion()) {
      this.container.classList.add("audit-reduced-motion");
    }

    // Listen for changes
    this.reducedMotionCleanup = onReducedMotionChange((prefersReduced) => {
      if (prefersReduced) {
        this.container.classList.add("audit-reduced-motion");
      } else {
        this.container.classList.remove("audit-reduced-motion");
      }
    });
  }

  /**
   * Deactivates the focus trap, pops the focus stack and removes any
   * listeners (e.g. reduced-motion). Call before discarding the panel.
   */
  public destroy(): void {
    deactivateFocusTrap();
    popFocusStack();
    this.reducedMotionCleanup?.();
    this.rovingTabindexCleanup?.();
  }

  private render(): void {
    if (this.results.length === 0) {
      this.container.innerHTML = `
        <div class="audit-panel-header">
          <h2 class="audit-panel-title" id="audit-panel-title">Audit Results</h2>
          <button class="audit-panel-close" aria-label="Close panel">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2"/>
            </svg>
          </button>
        </div>
        <div class="audit-panel-content">
          <div class="audit-empty" role="status" aria-live="polite">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>
            </svg>
            <p>No tatami-a11y components found</p>
            <button class="audit-btn audit-btn-primary" id="rescanBtn">Scan Page</button>
          </div>
        </div>
      `;
      this.container.querySelector("#rescanBtn")?.addEventListener("click", () => {
        window.dispatchEvent(new CustomEvent("tatami-a11y:rescan"));
      });
      return;
    }

    this.container.innerHTML = `
      <div class="audit-panel-header">
        <h2 class="audit-panel-title" id="audit-panel-title">Audit Results</h2>
        <button class="audit-panel-close" aria-label="Close panel">
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2"/>
          </svg>
        </button>
      </div>
      <div class="audit-panel-content">
        ${this.results
          .map(
            (result) => `
      <div class="audit-component" data-selector="${escapeHtml(result.selector)}" role="region" aria-label="${escapeHtml(result.component)} audit results">
        <div class="audit-component-header">
          <span class="audit-component-name">${escapeHtml(result.component)}</span>
          <span class="audit-violation-count ${getMaxImpactClass(result.violations)}">
            ${result.violations.length} violation${result.violations.length !== 1 ? "s" : ""}
          </span>
        </div>
        ${
          result.violations.length > 0
            ? `
          <div class="audit-violations">
            ${result.violations
              .map(
                (violation) => `
              <div class="audit-violation">
                <div class="audit-violation-header">
                  <span class="audit-impact-badge ${violation.impact}">${violation.impact}</span>
                  <span class="audit-violation-title">${escapeHtml(violation.description)}</span>
                </div>
                <p class="audit-violation-help">${escapeHtml(violation.help)}</p>
                <div class="audit-violation-actions">
                  <button class="audit-btn audit-btn-primary copy-fix" data-violation='${escapeHtml(JSON.stringify(violation))}'>Copy Fix</button>
                  <button class="audit-btn audit-btn-secondary inspect" data-selector="${escapeHtml(result.selector)}">Inspect</button>
                  <a class="audit-btn audit-btn-link" href="${violation.helpUrl}" target="_blank">WCAG Reference</a>
                </div>
              </div>
            `,
              )
              .join("")}
          </div>
        `
            : ""
        }
      </div>
    `,
          )
          .join("")}
      </div>
    `;

    this.container.querySelectorAll(".copy-fix").forEach((button) => {
      button.addEventListener("click", (clickEvent) => {
        const currentTarget = clickEvent.currentTarget;
        if (!(currentTarget instanceof HTMLElement)) return;
        const violationJson = currentTarget.dataset.violation;
        if (!violationJson) return;
        const violation = JSON.parse(violationJson);
        const snippet = generateFixSnippet(violation);
        this.onCopyFix?.(snippet);
        const originalText = currentTarget.textContent;
        currentTarget.textContent = "Copied!";
        setTimeout(() => {
          currentTarget.textContent = originalText ?? "Copy Fix";
        }, 1500);
      });
    });

    this.container.querySelectorAll(".inspect").forEach((button) => {
      button.addEventListener("click", (clickEvent) => {
        const currentTarget = clickEvent.currentTarget;
        if (!(currentTarget instanceof HTMLElement)) return;
        const selector = currentTarget.dataset.selector;
        if (!selector) return;
        this.onInspect?.(selector);
      });
    });

    this.container.querySelector(".audit-panel-close")?.addEventListener("click", () => {
      this.destroy();
    });
  }
}

function escapeHtml(text: string): string {
  const entities: Record<string, string> = {
    "&": ["&", "amp;"].join(""),
    "<": ["&", "lt;"].join(""),
    ">": ["&", "gt;"].join(""),
    '"': ["&", "quot;"].join(""),
    "'": ["&", "#39;"].join(""),
  };
  return text.replace(/[&<>"']/g, (char) => entities[char] ?? char);
}

function getMaxImpactClass(violations: Array<Violation>): string {
  if (violations.length === 0) return "none";
  const order: Record<"critical" | "serious" | "moderate" | "minor", number> = {
    critical: 4,
    serious: 3,
    moderate: 2,
    minor: 1,
  };
  return violations.reduce(
    (max: "critical" | "serious" | "moderate" | "minor", violation) =>
      order[violation.impact] > order[max] ? violation.impact : max,
    "minor",
  );
}

function generateFixSnippet(violation: Violation): string {
  const fixes: Record<string, string> = {
    "color-contrast": `// Fix: Ensure foreground/background contrast ratio >= 4.5:1 (AA) or 7:1 (AAA)
// Example: Increase contrast by adjusting colors
element.style.color = '#1a1a1a'; // Darker text
element.style.backgroundColor = '#ffffff'; // White background`,

    keyboard: `// Fix: Ensure element is keyboard accessible
element.setAttribute('tabindex', '0');
element.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    element.click();
  }
});`,

    "aria-required-attr": `// Fix: Add required ARIA attribute
element.setAttribute('aria-label', 'Descriptive label');
// or
element.setAttribute('aria-labelledby', 'label-id');`,

    "aria-valid-attr": `// Fix: Use valid ARIA attribute
// Remove invalid: element.removeAttribute('aria-invalidattr');
// Add valid: element.setAttribute('aria-expanded', 'false');`,

    label: `// Fix: Associate label with form control
// Option 1: Wrap in label
// <label>Label text <input></label>

// Option 2: Use for/id
const label = document.createElement('label');
label.htmlFor = 'input-id';
label.textContent = 'Label text';
element.parentNode?.insertBefore(label, element);
element.id = 'input-id';`,

    "heading-order": `// Fix: Use logical heading hierarchy
// <h1>Main</h1> -> <h2>Section</h2> -> <h3>Subsection</h3>
// Don't skip levels`,

    "image-alt": `// Fix: Add alt text to images
element.setAttribute('alt', 'Descriptive alternative text');
// For decorative images: element.setAttribute('alt', '');`,

    "landmark-one-main": `// Fix: Ensure exactly one main landmark
// <main>...</main> (only one per page)`,

    region: `// Fix: Add landmark region
element.setAttribute('role', 'region');
element.setAttribute('aria-label', 'Region name');`,
  };

  const knownFix = fixes[violation.id];
  if (knownFix) {
    return `// Fix for: ${violation.id} (${violation.impact})
${knownFix}`;
  }

  return `// Fix for: ${violation.id}
// ${violation.help}
// WCAG: ${violation.helpUrl}
// Impact: ${violation.impact}
// Element: ${violation.nodes[0]?.html || "unknown"}

// TODO: Implement fix based on violation details
console.log('Fix needed for:', '${violation.id}');`;
}
