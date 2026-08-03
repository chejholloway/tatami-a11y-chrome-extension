interface ScanResult {
  component: string;
  selector: string;
  violations: Array<{
    id: string;
    impact: 'critical' | 'serious' | 'moderate' | 'minor';
    description: string;
    help: string;
    helpUrl: string;
    nodes: Array<{ target: string[]; html: string }>;
  }>;
}

interface Warning {
  message: string;
  source: string;
  timestamp: number;
}

const componentList = document.getElementById('componentList')!;
const emptyState = document.getElementById('emptyState')!;
const warningList = document.getElementById('warningList')!;
const statusEl = document.getElementById('status')!;

let currentResults: ScanResult[] = [];
let currentWarnings: Warning[] = [];

function setStatus(text: string, className: 'ready' | 'scanning' | 'error' = 'ready') {
  statusEl.textContent = text;
  statusEl.className = `status ${className}`;
}

const triggerScan = async () => {
  setStatus('Scanning...', 'scanning');
  try {
    // Ensure content script is injected first (on-demand model)
    const injectResponse = await chrome.runtime.sendMessage({ type: 'ENSURE_CONTENT_SCRIPT' });
    if (!injectResponse.success) {
      throw new Error(injectResponse.error || 'Content script injection failed');
    }

    const response = await chrome.runtime.sendMessage({ type: 'GET_SCAN_RESULTS' });
    if (response.success && response.results) {
      currentResults = response.results;
      renderComponents();
      setStatus(`Found ${currentResults.length} component(s)`, 'ready');
    } else {
      throw new Error(response.error || 'Scan failed');
    }
  } catch (err) {
    setStatus('Scan failed', 'error');
    console.error(err);
  }
};

function renderComponents() {
  if (currentResults.length === 0) {
    emptyState.style.display = 'block';
    return;
  }
  emptyState.style.display = 'none';

  componentList.innerHTML = currentResults.map(result => {
    const maxImpact = result.violations.reduce((max, v) => {
      const order = { critical: 4, serious: 3, moderate: 2, minor: 1 };
      return order[v.impact] > order[max] ? v.impact : max;
    }, 'minor' as 'critical' | 'serious' | 'moderate' | 'minor');

    const violationCount = result.violations.length;
    const countClass = violationCount === 0 ? 'none' : maxImpact;

    return `
      <div class="component-item" data-selector="${escapeHtml(result.selector)}">
        <div class="component-header">
          <span class="component-name">${escapeHtml(result.component)}</span>
          <span class="violation-count ${countClass}">
            ${violationCount} violation${violationCount !== 1 ? 's' : ''}
          </span>
        </div>
        ${result.violations.length > 0 ? `
          <div class="violations">
            ${result.violations.map(v => `
              <div class="violation">
                <span class="impact-badge ${v.impact}">${v.impact}</span>
                <span class="violation-desc">${escapeHtml(v.description)}</span>
                <div class="violation-help">${escapeHtml(v.help)}</div>
                <div class="violation-actions">
                  <button class="btn btn-primary copy-fix" data-violation='${escapeHtml(JSON.stringify(v))}'>Copy Fix</button>
                  <button class="btn btn-secondary inspect-el" data-selector="${escapeHtml(result.selector)}">Inspect</button>
                  <a class="btn btn-ghost" href="${v.helpUrl}" target="_blank">WCAG Ref</a>
                </div>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `;
  }).join('');

  componentList.querySelectorAll('.copy-fix').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const violation = JSON.parse((e.currentTarget as HTMLElement).dataset.violation!);
      copyFixSnippet(violation);
    });
  });

  componentList.querySelectorAll('.inspect-el').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const selector = (e.currentTarget as HTMLElement).dataset.selector!;
      inspectElement(selector);
    });
  });
}

function renderWarnings() {
  if (currentWarnings.length === 0) {
    warningList.innerHTML = `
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

  warningList.innerHTML = currentWarnings.map(w => `
    <div class="component-item">
      <div class="component-header">
        <span class="component-name" style="background:#fff7ed;color:#ea580c;">Console Warning</span>
        <span class="violation-count serious">${new Date(w.timestamp).toLocaleTimeString()}</span>
      </div>
      <div class="violations">
        <div class="violation">
          <span class="impact-badge serious">warning</span>
          <span class="violation-desc">${escapeHtml(w.message)}</span>
          <div class="violation-help">Source: ${escapeHtml(w.source)}</div>
        </div>
      </div>
    </div>
  `).join('');
}

function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, c => ({
    '&': '&', '<': '<', '>': '>', '"': '"', "'": '\''
  })[c]!);
}

function copyFixSnippet(violation: ScanResult['violations'][0]) {
  const snippet = generateFixSnippet(violation);
  navigator.clipboard.writeText(snippet).then(() => {
    const original = (event?.target as HTMLElement)?.textContent;
    if (event?.target) (event.target as HTMLElement).textContent = 'Copied!';
    setTimeout(() => { if (event?.target) (event.target as HTMLElement).textContent = original || 'Copy Fix'; }, 1500);
  });
}

function generateFixSnippet(violation: ScanResult['violations'][0]): string {
  const fixes: Record<string, string> = {
    'color-contrast': `// Fix: Ensure foreground/background contrast ratio ≥ 4.5:1 (AA) or 7:1 (AAA)
// Example: Increase contrast by adjusting colors
element.style.color = '#1a1a1a'; // Darker text
element.style.backgroundColor = '#ffffff'; // White background`,

    'keyboard': `// Fix: Ensure element is keyboard accessible
element.setAttribute('tabindex', '0');
element.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    element.click();
  }
});`,

    'aria-required-attr': `// Fix: Add required ARIA attribute
element.setAttribute('aria-label', 'Descriptive label');
// or
element.setAttribute('aria-labelledby', 'label-id');`,

    'aria-valid-attr': `// Fix: Use valid ARIA attribute
// Remove invalid: element.removeAttribute('aria-invalidattr');
// Add valid: element.setAttribute('aria-expanded', 'false');`,

    'label': `// Fix: Associate label with form control
// Option 1: Wrap in label
// <label>Label text <input></label>

// Option 2: Use for/id
const label = document.createElement('label');
label.htmlFor = 'input-id';
label.textContent = 'Label text';
element.parentNode?.insertBefore(label, element);
element.id = 'input-id';`,

    'heading-order': `// Fix: Use logical heading hierarchy
// <h1>Main</h1> → <h2>Section</h2> → <h3>Subsection</h3>
// Don't skip levels`,

    'image-alt': `// Fix: Add alt text to images
element.setAttribute('alt', 'Descriptive alternative text');
// For decorative images: element.setAttribute('alt', '');`,

    'landmark-one-main': `// Fix: Ensure exactly one main landmark
// <main>...</main> (only one per page)`,

    'region': `// Fix: Add landmark region
element.setAttribute('role', 'region');
element.setAttribute('aria-label', 'Region name');`,
  };

  const specificFix = fixes[violation.id];
  if (specificFix) return specificFix;

  return `// Fix for: ${violation.id}
// ${violation.help}
// WCAG: ${violation.helpUrl}
// Impact: ${violation.impact}
// Element: ${violation.nodes[0]?.html || 'unknown'}

// TODO: Implement fix based on violation details
console.log('Fix needed for:', '${violation.id}');`;
}

function inspectElement(selector: string) {
  chrome.runtime.sendMessage({ type: 'INSPECT_ELEMENT', selector });
  window.close();
}

chrome.runtime.onMessage.addListener((message) => {
  if (message.type === 'WARNING_INTERCEPTED') {
    currentWarnings.unshift(message.warning);
    if (currentWarnings.length > 50) currentWarnings.pop();
    renderWarnings();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  triggerScan();

  const observer = new MutationObserver(() => {
    const hasComponents = document.querySelector('[data-tatami-component]');
    if (hasComponents && currentResults.length === 0) {
      triggerScan();
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });
});