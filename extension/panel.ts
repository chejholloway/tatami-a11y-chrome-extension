import { announce, checkReducedMotion, onReducedMotionChange } from "tatami-a11y";

interface ScanResult {
  component: string;
  selector: string;
  violations: Array<{
    id: string;
    impact: "critical" | "serious" | "moderate" | "minor";
    description: string;
    help: string;
    helpUrl: string;
    nodes: Array<{ target: Array<string>; html: string }>;
  }>;
}

interface Warning {
  message: string;
  source: string;
  timestamp: number;
}

declare global {
  interface Window {
    currentResults: Array<ScanResult>;
    currentWarnings: Array<Warning>;
    componentList: HTMLElement;
    emptyState: HTMLElement;
    warningList: HTMLElement;
    statusEl: HTMLElement;
    scanBtn: HTMLButtonElement;
    backgroundPort: chrome.runtime.Port;
  }
}

window.currentResults ??= [];
window.currentWarnings ??= [];
window.componentList ??= getRequiredElement("componentList");
window.emptyState ??= getRequiredElement("emptyState");
window.warningList ??= getRequiredElement("warningList");
window.statusEl ??= getRequiredElement("status");
window.scanBtn ??= getRequiredElement("scanBtn") as HTMLButtonElement;

function getRequiredElement(id: string): HTMLElement {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Missing required panel element: ${id}`);
  return element;
}

if (
  !window.componentList ||
  !window.emptyState ||
  !window.warningList ||
  !window.statusEl ||
  !window.scanBtn
) {
  throw new Error("Missing required panel elements");
}

// Establish connection to background service worker
window.backgroundPort = chrome.runtime.connect({ name: "devtools-panel" });

window.backgroundPort.onMessage.addListener((message) => {
  if (message.type === "SCAN_RESULTS") {
    if (message.success && message.results) {
      window.currentResults = message.results;
      renderComponents();
      setStatus(`Found ${window.currentResults.length} component(s)`, "ready");
      announce(
        `Scan complete. Found ${window.currentResults.length} component${window.currentResults.length !== 1 ? "s" : ""}`,
      );
    } else {
      setStatus("Scan failed", "error");
      console.error(message.error);
    }
    window.scanBtn.disabled = false;
  }
});

window.backgroundPort.onDisconnect.addListener(() => {
  console.log("Disconnected from background service worker");
  // Attempt to reconnect
  window.backgroundPort = chrome.runtime.connect({ name: "devtools-panel" });
});

export function setStatus(text: string, className: "ready" | "scanning" | "error" = "ready"): void {
  window.statusEl.textContent = text;
  window.statusEl.className = `status ${className}`;
}

export async function triggerScan(): Promise<void> {
  setStatus("Scanning...", "scanning");
  window.scanBtn.disabled = true;

  try {
    const tabId = chrome.devtools.inspectedWindow.tabId;
    if (!tabId) {
      throw new Error("No tab ID available");
    }

    // Send scan request via port to background
    window.backgroundPort.postMessage({
      type: "SCAN_REQUEST",
      tabId: tabId,
    });
  } catch (error) {
    setStatus("Scan failed", "error");
    window.scanBtn.disabled = false;
    console.error(error);
  }
}

// Attach scan button listener
window.scanBtn.addEventListener("click", () => {
  triggerScan();
});

export function renderComponents(): void {
  if (window.currentResults.length === 0) {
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
      const countClass = violationCount === 0 ? "none" : maxImpact;

      return `
      <div class="component-item" data-selector="${escapeHtml(result.selector)}">
        <div class="component-header">
          <span class="component-name">${escapeHtml(result.component)}</span>
          <span class="violation-count ${countClass}">
            ${violationCount} violation${violationCount !== 1 ? "s" : ""}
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
                  <a class="btn btn-ghost" href="${violation.helpUrl}" target="_blank">WCAG Ref</a>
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

// Ensure keyboard accessibility:
// - Add tabindex="0" to interactive elements
// - Add keyboard event handlers (Enter, Space)
// - Ensure focus indicator is visible
// - Test keyboard navigation through entire component

element.setAttribute('tabindex', '0');
element.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    // Trigger the same action as click
    element.click();
  }
});`,

    "aria-label": `// Fix for: ${violation.id} (${violation.impact})
// ${violation.help}
// Element: ${violation.nodes[0]?.html || "unknown"}

// Add descriptive label for screen readers
element.setAttribute('aria-label', 'Descriptive text here');
// OR if there's visible text nearby, use aria-labelledby
element.setAttribute('aria-labelledby', 'label-id');`,

    focusable: `// Fix for: ${violation.id} (${violation.impact})
// ${violation.help}
// Element: ${violation.nodes[0]?.html || "unknown"}

// Make element focusable if interactive
element.setAttribute('tabindex', '0');

// OR remove from tab order if decorative
element.setAttribute('tabindex', '-1');`,
  };

  return (
    fixes[violation.id] ||
    `// Fix for: ${violation.id} (${violation.impact})
// ${violation.help}
// Element: ${violation.nodes[0]?.html || "unknown"}
// See: ${violation.helpUrl}

// Review the element against WCAG requirements
// https://www.w3.org/WAI/WCAG21/quickref/`
  );
}

export function inspectElement(selector: string): void {
  chrome.devtools.inspectedWindow.eval(
    `inspect(document.querySelector('${selector.replace(/'/g, "\\'")}))`,
    (result, error) => {
      if (error) {
        console.error("Failed to inspect element:", error);
      }
    },
  );
}

// Handle reduced motion preference
if (checkReducedMotion()) {
  document.body.classList.add("panel-reduced-motion");
}

onReducedMotionChange((prefersReduced) => {
  if (prefersReduced) {
    document.body.classList.add("panel-reduced-motion");
  } else {
    document.body.classList.remove("panel-reduced-motion");
  }
});
