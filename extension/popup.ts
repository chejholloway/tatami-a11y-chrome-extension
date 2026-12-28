import { announce, checkReducedMotion, onReducedMotionChange } from "tatami-a11y";

import { normalizeResults, normalizeWarnings } from "./results";
import type { AuditResult as ScanResult, AuditWarning as Warning } from "./results";

declare global {
  interface Window {
    currentResults: Array<ScanResult>;
    currentWarnings: Array<Warning>;
    componentList: HTMLElement;
    emptyState: HTMLElement;
    warningList: HTMLElement;
    statusEl: HTMLElement;
  }
}

window.currentResults ??= [];
window.currentWarnings ??= [];
// Not `??=`: browsers expose elements by id on `window`, so these would look
// already set, then turn undefined once the element leaves the page.
window.componentList = getRequiredElement("componentList");
window.emptyState = getRequiredElement("emptyState");
window.warningList = getRequiredElement("warningList");
window.statusEl = getRequiredElement("status");

function getRequiredElement(id: string): HTMLElement {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Missing required popup element: ${id}`);
  return element;
}

if (!window.componentList || !window.emptyState || !window.warningList || !window.statusEl) {
  throw new Error("Missing required popup elements");
}

/**
 * Updates the popup's status line and its tone class.
 *
 * @param text - The status text to display.
 * @param className - Visual state; defaults to the neutral `ready` tone.
 */
export function setStatus(text: string, className: "ready" | "scanning" | "error" = "ready"): void {
  window.statusEl.textContent = text;
  window.statusEl.className = `status ${className}`;
}

let scannedTabId: number | undefined;

export async function triggerScan(): Promise<void> {
  setStatus("Scanning...", "scanning");
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    scannedTabId = tab?.id;
    const tabId = scannedTabId;

    const injectResponse = await chrome.runtime.sendMessage({
      type: "ENSURE_CONTENT_SCRIPT",
      tabId,
    });
    if (!injectResponse.success) {
      throw new Error(injectResponse.error || "Content script injection failed");
    }

    const response = await chrome.runtime.sendMessage({ type: "GET_SCAN_RESULTS", tabId });
    if (response.success && response.results) {
      window.currentResults = normalizeResults(response.results);
      renderComponents();
      setStatus(`Found ${window.currentResults.length} component(s)`, "ready");
      announce(
        `Scan complete. Found ${window.currentResults.length} component${window.currentResults.length !== 1 ? "s" : ""}`,
      );
    } else {
      throw new Error(response.error || "Scan failed");
    }

    const captured = await chrome.runtime.sendMessage({ type: "GET_WARNINGS", tabId });
    if (captured?.success) {
      window.currentWarnings = normalizeWarnings(captured.warnings).slice(0, 50);
      renderWarnings();
    }
  } catch (error) {
    setStatus("Scan failed", "error");
    console.error(error);
  }
}

export function renderComponents(): void {
  if (window.currentResults.length === 0) {
    window.componentList.replaceChildren(window.emptyState);
    window.emptyState.style.display = "block";
    return;
  }
  window.emptyState.style.display = "none";

  window.componentList.innerHTML = window.currentResults
    .map((result) => {
      const maxImpact = result.violations.reduce(
        (max: "critical" | "serious" | "moderate" | "minor", violation) => {
          const order = { critical: 4, serious: 3, moderate: 2, minor: 1 };
          return order[violation.impact] > order[max] ? violation.impact : max;
        },
        "minor",
      );

      const violationCount = result.violations.length;
      const countClass = result.error ? "serious" : violationCount === 0 ? "none" : maxImpact;

      return `
      <div class="component-item" data-selector="${escapeHtml(result.selector)}">
        <div class="component-header">
          <span class="component-name">${escapeHtml(result.component)}</span>
          <span class="violation-count ${countClass}">
            ${result.error ? "check failed" : `${violationCount} violation${violationCount !== 1 ? "s" : ""}`}
          </span>
        </div>
        ${
          result.violations.length > 0
            ? `
          <div class="violations">
            ${result.violations
              .map(
                (violation) => `
              <div class="violation">
                <span class="impact-badge ${violation.impact}">${violation.impact}</span>
                <span class="violation-desc">${escapeHtml(violation.description)}</span>
                <div class="violation-help">${escapeHtml(violation.help)}</div>
                <div class="violation-actions">
                  <button class="btn btn-primary copy-fix" data-violation='${escapeHtml(JSON.stringify(violation))}'>Copy Fix</button>
                  <button class="btn btn-secondary inspect-el" data-selector="${escapeHtml(result.selector)}">Inspect</button>
                  <a class="btn btn-ghost" href="${escapeHtml(violation.helpUrl)}" target="_blank">WCAG Ref</a>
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
    `;
    })
    .join("");

  window.componentList.querySelectorAll(".copy-fix").forEach((button) => {
    button.addEventListener("click", (clickEvent) => {
      const currentTarget = clickEvent.currentTarget;
      if (!(currentTarget instanceof HTMLElement)) return;
      const violationJson = currentTarget.dataset.violation;
      if (!violationJson) return;
      const violation = JSON.parse(violationJson);
      copyFixSnippet(violation);
      const originalText = currentTarget.textContent;
      currentTarget.textContent = "Copied!";
      setTimeout(() => {
        currentTarget.textContent = originalText ?? "Copy Fix";
      }, 1500);
    });
  });

  window.componentList.querySelectorAll(".inspect-el").forEach((button) => {
    button.addEventListener("click", (clickEvent) => {
      const currentTarget = clickEvent.currentTarget;
      if (!(currentTarget instanceof HTMLElement)) return;
      const selector = currentTarget.dataset.selector;
      if (!selector) return;
      inspectElement(selector);
    });
  });
}

export function renderWarnings(): void {
  if (window.currentWarnings.length === 0) {
    window.warningList.innerHTML = `
      <div class="empty-state">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
          <path d="M12 17h.01"/>
        </svg>
        <div>No warnings intercepted</div>
      </div>
    `;
    return;
  }

  window.warningList.innerHTML = window.currentWarnings
    .map(
      (warning) => `
    <div class="component-item">
      <div class="component-header">
        <span class="component-name" style="background:#fff7ed;color:#ea580c;">Console Warning</span>
        <span class="violation-count serious">${new Date(warning.timestamp).toLocaleTimeString()}</span>
      </div>
      <div class="violations">
        <div class="violation">
          <span class="impact-badge serious">warning</span>
          <span class="violation-desc">${escapeHtml(warning.message)}</span>
          <div class="violation-help">Source: ${escapeHtml(warning.source)}</div>
        </div>
      </div>
    </div>
  `,
    )
    .join("");
}

export function escapeHtml(text: string): string {
  const entities: Record<string, string> = {
    "&": ["&", "amp;"].join(""),
    "<": ["&", "lt;"].join(""),
    ">": ["&", "gt;"].join(""),
    '"': ["&", "quot;"].join(""),
    "'": ["&", "#39;"].join(""),
  };
  return text.replace(/[&<>"']/g, (char) => entities[char] ?? char);
}

export function copyFixSnippet(violation: ScanResult["violations"][0]): void {
  navigator.clipboard?.writeText(generateFixSnippet(violation));
}

export function generateFixSnippet(violation: ScanResult["violations"][0]): string {
  const fixes: Record<string, string> = {
    "color-contrast": `// Fix for: ${violation.id} (${violation.impact})
// ${violation.help}
// Element: ${violation.nodes[0]?.html || "unknown"}

// Ensure foreground/background contrast >= 4.5:1 (AA) or 7:1 (AAA)
// Adjust colors to meet requirements

// Example - darken text on light background:
element.style.color = '#1a1a1a';        // Dark text
element.style.backgroundColor = '#fff'; // White background

// Example - lighten text on dark background:
element.style.color = '#fff';           // White text
element.style.backgroundColor = '#1a1a1a'; // Dark background

// Test with: https://webaim.org/resources/contrastchecker/`,

    keyboard: `// Fix for: ${violation.id} (${violation.impact})
// ${violation.help}
// Element: ${violation.nodes[0]?.html || "unknown"}

// Make element focusable and operable via keyboard

// 1. Add to tab order
element.setAttribute('tabindex', '0');

// 2. Handle keyboard activation
element.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    element.click();
  }
});

// 3. Ensure visible focus style
element.style.outline = 'none';
element.addEventListener('focus', () => {
  element.style.boxShadow = '0 0 0 2px #2563eb, 0 0 0 4px white';
});
element.addEventListener('blur', () => {
  element.style.boxShadow = '';
});`,

    "aria-required-attr": `// Fix for: ${violation.id} (${violation.impact})
// ${violation.help}
// Element: ${violation.nodes[0]?.html || "unknown"}

// Add required ARIA attribute based on element role

// Common required attributes:
// - role="button" -> aria-label or aria-labelledby
// - role="dialog" -> aria-label or aria-labelledby
// - role="menuitem" -> aria-label or text content
// - role="tab" -> aria-controls, aria-selected

// Example for button without accessible name:
element.setAttribute('aria-label', 'Descriptive button label');

// Or reference existing label:
element.setAttribute('aria-labelledby', 'label-element-id');`,

    "aria-valid-attr": `// Fix for: ${violation.id} (${violation.impact})
// ${violation.help}
// Element: ${violation.nodes[0]?.html || "unknown"}

// Remove invalid ARIA attribute and add valid one

// Common invalid -> valid mappings:
// aria-required -> aria-required="true" (boolean string)
// aria-selected -> aria-selected="true" (boolean string)
// aria-expanded -> aria-expanded="false" (boolean string)
// aria-hidden -> aria-hidden="true" (boolean string)

// Check https://www.w3.org/WAI/ARIA/apg/ for valid attributes per role

// Example:
element.removeAttribute('aria-invalidattr');
element.setAttribute('aria-expanded', 'false');`,

    label: `<!-- Fix for: ${violation.id} (${violation.impact}) -->
<!-- ${violation.help} -->
<!-- Element: ${violation.nodes[0]?.html || "unknown"} -->

<!-- Option 1: Wrap label around input (implicit association) -->
<label>
  Email address
  <input type="email" name="email">
</label>

<!-- Option 2: Explicit for/id association -->
<label for="email-input">Email address</label>
<input type="email" id="email-input" name="email">

<!-- Option 3: aria-label on input (when visual label not possible) -->
<input type="email" aria-label="Email address" name="email">

<!-- Option 4: aria-labelledby referencing visible text -->
<span id="email-label">Email address</span>
<input type="email" aria-labelledby="email-label" name="email">`,

    "heading-order": `<!-- Fix for: ${violation.id} (${violation.impact}) -->
<!-- ${violation.help} -->
<!-- Element: ${violation.nodes[0]?.html || "unknown"} -->

<!-- Correct heading hierarchy - never skip levels -->
<h1>Main page title</h1>
  <h2>Section title</h2>
    <h3>Subsection</h3>
    <h3>Another subsection</h3>
  <h2>Another section</h2>
    <h3>Subsection</h3>
      <h4>Deep subsection</h4>

<!-- Incorrect - skips from h1 to h3 -->
<!-- <h1>Title</h1><h3>Section</h3> -->`,

    "image-alt": `<!-- Fix for: ${violation.id} (${violation.impact}) -->
<!-- ${violation.help} -->
<!-- Element: ${violation.nodes[0]?.html || "unknown"} -->

<!-- Informative images: descriptive alt -->
<img src="chart.png" alt="Bar chart showing 40% increase in Q3 sales">

<!-- Decorative images: empty alt (hidden from screen readers) -->
<img src="divider.png" alt="" role="presentation">
<!-- or -->
<img src="icon.png" alt="" aria-hidden="true">

<!-- Complex images: alt + long description -->
<img src="diagram.png" alt="Flowchart of user journey" aria-describedby="diagram-desc">
<div id="diagram-desc">Detailed description of the flowchart...</div>`,

    "landmark-one-main": `<!-- Fix for: ${violation.id} (${violation.impact}) -->
<!-- ${violation.help} -->
<!-- Element: ${violation.nodes[0]?.html || "unknown"} -->

<!-- Exactly one <main> per page -->
<body>
  <header>...</header>
  <nav>...</nav>
  <main>
    <!-- Primary content here -->
  </main>
  <footer>...</footer>
</body>

<!-- Remove extra main elements or convert to section/article/aside -->`,

    region: `<!-- Fix for: ${violation.id} (${violation.impact}) -->
<!-- ${violation.help} -->
<!-- Element: ${violation.nodes[0]?.html || "unknown"} -->

<!-- Add role="region" with aria-label or aria-labelledby -->
<div role="region" aria-label="Search results">
  <!-- Region content -->
</div>

<!-- Or reference existing heading -->
<div role="region" aria-labelledby="results-heading">
  <h2 id="results-heading">Search Results</h2>
  <!-- Region content -->
</div>`,
  };

  const specificFix = fixes[violation.id];
  if (specificFix) return specificFix;

  return `// Fix for: ${violation.id} (${violation.impact})
// ${violation.help}
// WCAG Reference: ${violation.helpUrl}
// Affected element: ${violation.nodes[0]?.html || "unknown"}

// TODO: Implement fix based on violation details
// 1. Identify the specific accessibility issue
// 2. Apply the appropriate ARIA/HTML fix
// 3. Test with screen reader and keyboard

console.log('Fix needed for:', '${violation.id}');`;
}

export function inspectElement(selector: string): void {
  chrome.runtime.sendMessage({ type: "INSPECT_ELEMENT", selector, tabId: scannedTabId });
  window.close();
}

function setupReducedMotion(): void {
  const body = document.body;

  // Initial check
  if (checkReducedMotion()) {
    body.classList.add("popup-reduced-motion");
  }

  // Listen for changes
  onReducedMotionChange((prefersReduced) => {
    if (prefersReduced) {
      body.classList.add("popup-reduced-motion");
    } else {
      body.classList.remove("popup-reduced-motion");
    }
  });
}

chrome.runtime.onMessage.addListener((message) => {
  if (message.type === "WARNING_INTERCEPTED") {
    window.currentWarnings = [message.warning, ...window.currentWarnings].slice(0, 50);
    renderWarnings();
  }
});

export function init(): void {
  document.addEventListener("DOMContentLoaded", () => {
    setupReducedMotion();

    setTimeout(() => {
      triggerScan();
    }, 0);
  });
}

init();
