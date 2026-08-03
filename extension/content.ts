interface ScanResult {
  component: string;
  selector: string;
  element: Element;
  violations: Array<AxeViolation>;
}

interface AxeViolation {
  id: string;
  impact: 'critical' | 'serious' | 'moderate' | 'minor';
  description: string;
  help: string;
  helpUrl: string;
  nodes: Array<{
    target: Array<string>;
    html: string;
  }>;
}

interface AxeRunOptions {
  runOnly?: {
    type: 'tag' | 'rule';
    values: Array<string>;
  };
}

interface AxeNodeResult {
  target: Array<string>;
  html: string;
}

interface AxeViolationResult {
  id: string;
  impact: 'critical' | 'serious' | 'moderate' | 'minor' | null;
  description: string;
  help: string;
  helpUrl: string;
  nodes: Array<AxeNodeResult>;
}

interface AxeResults {
  violations: Array<AxeViolationResult>;
}

let scanResults: Array<ScanResult> = [];
// Guard against overlapping scans (e.g. two GET_SCAN_RESULTS requests racing each other)
let isScanning = false;

const scanPage = async (): Promise<Array<ScanResult>> => {
  if (isScanning) return scanResults;
  isScanning = true;

  try {
    const components = document.querySelectorAll('[data-tatami-component]');
    const scanPromises = Array.from(components).map(async (element) => {
      const componentName = element.getAttribute('data-tatami-component');
      if (!componentName) return null;
      const violations = await runAxeCheck(element);
      return {
        component: componentName,
        selector: getUniqueSelector(element),
        element,
        violations,
      };
    });

    const results = (await Promise.all(scanPromises)).filter(
      (result): result is ScanResult => result !== null
    );

    scanResults = results;
    return results;
  } finally {
    isScanning = false;
  }
};

async function runAxeCheck(element: Element): Promise<Array<AxeViolation>> {
  try {
    const axe = await import('axe-core');
    const results: AxeResults = await axe.default.run(element, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] },
    });
    return results.violations.map((violation): AxeViolation => ({
      id: violation.id,
      impact: violation.impact || 'minor',
      description: violation.description,
      help: violation.help,
      helpUrl: violation.helpUrl,
      nodes: violation.nodes.map((node) => ({
        target: node.target,
        html: node.html,
      })),
    }));
  } catch {
    return [];
  }
}

function buildSelectorPart(element: Element): string {
  let selectorPart = element.tagName.toLowerCase();
  if (element.className && typeof element.className === 'string') {
    const classes = element.className.trim().split(/\s+/).filter((className) => className);
    if (classes.length) selectorPart += '.' + classes.join('.');
  }
  const tatamiAttribute = element.getAttribute('data-tatami-component');
  if (tatamiAttribute) {
    selectorPart += `[data-tatami-component="${tatamiAttribute}"]`;
  }
  return selectorPart;
}

// Walk the ancestor chain recursively so the selector reads top-down (body -> element)
function collectAncestorSelectors(element: Element | null): Array<string> {
  if (!element || element === document.body) return [];
  return [...collectAncestorSelectors(element.parentElement), buildSelectorPart(element)];
}

function getUniqueSelector(element: Element): string {
  if (element.id) return `#${element.id}`;
  return collectAncestorSelectors(element).join(' > ');
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === 'GET_SCAN_RESULTS') {
    scanPage().then((results) => {
      sendResponse({
        success: true,
        results: results.map((result) => ({
          component: result.component,
          selector: result.selector,
          violations: result.violations,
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
