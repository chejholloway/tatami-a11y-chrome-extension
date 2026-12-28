import { normalizeResults, normalizeWarnings } from "./results";
import type { AuditResult, AuditWarning } from "./results";
import type { AuditState } from "./content";

const POLL_MS = 100;
const TIMEOUT_MS = 60_000;

function evalInPage<T>(expression: string): Promise<T> {
  return new Promise((resolve, reject) => {
    chrome.devtools.inspectedWindow.eval(expression, (result, error) => {
      if (error) reject(new Error(error.value || error.description || error.code || "eval failed"));
      else resolve(result as T);
    });
  });
}

async function loadInPage(file: string): Promise<void> {
  const source = await (await fetch(chrome.runtime.getURL(file))).text();
  await evalInPage(`${source}\n;undefined`);
}

/**
 * Scans the inspected page from the DevTools panel. This goes through
 * `inspectedWindow.eval` because opening DevTools does not grant `activeTab`,
 * so `chrome.scripting` would be refused without broad host permissions.
 */
export async function scanInspectedPage(): Promise<{
  results: Array<AuditResult>;
  warnings: Array<AuditWarning>;
}> {
  await loadInPage("page-warnings.js");
  await loadInPage("content.js");
  await evalInPage("window.__tatamiA11yAudit__.start()");

  const deadline = Date.now() + TIMEOUT_MS;
  let state = await evalInPage<AuditState>("window.__tatamiA11yAudit__.state()");
  while (!state.done) {
    if (Date.now() > deadline) throw new Error("Scan timed out");
    await new Promise((resolve) => setTimeout(resolve, POLL_MS));
    state = await evalInPage<AuditState>("window.__tatamiA11yAudit__.state()");
  }
  if (state.error) throw new Error(state.error);

  return {
    results: normalizeResults(state.results),
    warnings: normalizeWarnings(await evalInPage("window.__tatamiA11yWarnings__()")),
  };
}
