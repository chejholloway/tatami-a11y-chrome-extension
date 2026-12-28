// Built as one self-contained classic script: injected files cannot use `import`.
import { pageAxe } from "./page-axe";
import axe from "axe-core";
import type { AuditResult, AuditViolation } from "./results";

export interface AuditState {
  done: boolean;
  results: Array<AuditResult>;
  error?: string;
}

declare global {
  interface Window {
    /** Lets the DevTools panel, which cannot await a promise in the page, start and poll a scan. */
    __tatamiA11yAudit__?: { start: () => void; state: () => AuditState };
  }
}

if (pageAxe) Object.defineProperty(window, "axe", pageAxe);
else Reflect.deleteProperty(window, "axe");

const HIGHLIGHT_MS = 3000;
let activeScan: Promise<Array<AuditResult>> | null = null;

/** Scans the page. Callers that arrive mid-scan share the one in progress. */
export function scanPage(): Promise<Array<AuditResult>> {
  activeScan ??= runScan().finally(() => {
    activeScan = null;
  });
  return activeScan;
}

async function runScan(): Promise<Array<AuditResult>> {
  const results: Array<AuditResult> = [];
  // One at a time: axe refuses to start a run while another is in progress.
  for (const element of document.querySelectorAll("[data-tatami-component]")) {
    const component = element.getAttribute("data-tatami-component");
    if (!component) continue;
    const result: AuditResult = { component, selector: getUniqueSelector(element), violations: [] };
    try {
      result.violations = await runAxeCheck(element);
    } catch (error) {
      result.error = error instanceof Error ? error.message : String(error);
    }
    results.push(result);
  }
  return results;
}

async function runAxeCheck(element: Element): Promise<Array<AuditViolation>> {
  const { violations } = await axe.run(element, {
    runOnly: {
      type: "tag",
      values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"],
    },
  });
  return violations.map((violation) => ({
    id: violation.id,
    impact: violation.impact ?? "minor",
    description: violation.description,
    help: violation.help,
    helpUrl: violation.helpUrl,
    nodes: violation.nodes.map((node) => ({ target: node.target.map(String), html: node.html })),
  }));
}

export function getUniqueSelector(element: Element): string {
  if (element.id) {
    const byId = `#${CSS.escape(element.id)}`;
    if (document.querySelectorAll(byId).length === 1) return byId;
  }
  const tag = CSS.escape(element.localName);
  const parent = element.parentElement;
  if (!parent) return tag;
  const sameTag = Array.from(parent.children).filter(
    (sibling) => sibling.localName === element.localName,
  );
  const part = sameTag.length > 1 ? `${tag}:nth-of-type(${sameTag.indexOf(element) + 1})` : tag;
  return `${getUniqueSelector(parent)} > ${part}`;
}

/** Scrolls to an element and outlines it briefly. */
export function highlightElement(selector: string): boolean {
  const element = document.querySelector(selector);
  if (!(element instanceof HTMLElement)) return false;
  element.scrollIntoView({ block: "center" });
  const outline = element.animate?.(
    { outline: ["3px solid #2563eb", "3px solid #2563eb"], outlineOffset: ["2px", "2px"] },
    HIGHLIGHT_MS,
  );
  return Boolean(outline);
}

function start(): void {
  let state: AuditState = { done: false, results: [] };
  window.__tatamiA11yAudit__ = { start, state: () => state };
  scanPage().then(
    (results) => (state = { done: true, results }),
    (error) => (state = { done: true, results: [], error: String(error) }),
  );
}

// The file is injected on every scan; only the first copy should listen.
if (!window.__tatamiA11yAudit__) {
  window.__tatamiA11yAudit__ = { start, state: () => ({ done: false, results: [] }) };

  // Absent when the DevTools panel evaluates this file in the page itself.
  globalThis.chrome?.runtime?.onMessage?.addListener((message, _sender, sendResponse) => {
    if (message.type === "GET_SCAN_RESULTS") {
      scanPage().then(
        (results) => sendResponse({ success: true, results }),
        (error) => sendResponse({ success: false, error: String(error) }),
      );
      return true;
    }
    if (message.type === "INSPECT_ELEMENT") {
      sendResponse({ success: highlightElement(message.selector) });
    }
  });
}
