interface ScanResult {
  component: string;
  selector: string;
  element: Element;
  violations: AxeViolation[];
}

interface AxeViolation {
  id: string;
  impact: 'critical' | 'serious' | 'moderate' | 'minor';
  description: string;
  help: string;
  helpUrl: string;
  nodes: Array<{
    target: string[];
    html: string;
  }>;
}

interface AxeRunOptions {
  runOnly?: {
    type: 'tag' | 'rule';
    values: string[];
  };
}

interface AxeNodeResult {
  target: string[];
  html: string;
}

interface AxeViolationResult {
  id: string;
  impact: 'critical' | 'serious' | 'moderate' | 'minor' | null;
  description: string;
  help: string;
  helpUrl: string;
  nodes: AxeNodeResult[];
}

interface AxeResults {
  violations: AxeViolationResult[];
}

let scanResults: ScanResult[] = [];
let isScanning = false;

const scanPage = async (): Promise<ScanResult[]> => {
  if (isScanning) return scanResults;
  isScanning = true;

  try {
    const components = document.querySelectorAll('[data-tatami-component]');
    const results: ScanResult[] = [];

    for (const el of Array.from(components)) {
      const componentName = el.getAttribute('data-tatami-component');
      if (!componentName) continue;

      const violations = await runAxeCheck(el);
      results.push({
        component: componentName,
        selector: getUniqueSelector(el),
        element: el,
        violations,
      });
    }

    scanResults = results;
    return results;
  } finally {
    isScanning = false;
  }
}

async function runAxeCheck(element: Element): Promise<AxeViolation[]> {
  try {
    const axe = await import('axe-core');
    const results: AxeResults = await axe.default.run(element, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] },
    });
    return results.violations.map((v): AxeViolation => ({
      id: v.id,
      impact: v.impact || 'minor',
      description: v.description,
      help: v.help,
      helpUrl: v.helpUrl,
      nodes: v.nodes.map((n) => ({
        target: n.target,
        html: n.html,
      })),
    }));
  } catch {
    return [];
  }
}

function getUniqueSelector(el: Element): string {
  if (el.id) return `#${el.id}`;
  const parts: string[] = [];
  let current: Element | null = el;
  while (current && current !== document.body) {
    let selector = current.tagName.toLowerCase();
    if (current.className && typeof current.className === 'string') {
      const classes = current.className.trim().split(/\s+/).filter(c => c);
      if (classes.length) selector += '.' + classes.join('.');
    }
    if (current.getAttribute('data-tatami-component')) {
      selector += `[data-tatami-component="${current.getAttribute('data-tatami-component')}"]`;
    }
    parts.unshift(selector);
    current = current.parentElement;
  }
  return parts.join(' > ');
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === 'GET_SCAN_RESULTS') {
    scanPage().then((results) => {
      sendResponse({
        success: true,
        results: results.map((r) => ({
          component: r.component,
          selector: r.selector,
          violations: r.violations,
        })),
      });
    });
    return true;
  }
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', scanPage);
} else {
  scanPage();
}