import { Accordion, Carousel, Combobox, CommandPalette, DatePicker, Dialog, Disclosure, Dropdown, MenuButton, Modal, MultiselectListbox, ReorderableList, Tabs, Toast, Tooltip, TreeView } from 'tatami-a11y';

declare global {
  interface Window {
    __tatamiComponents__: Map<string, unknown>;
    __tatamiScanner__: {
      scan: () => Promise<ScanResult[]>;
      getResults: () => ScanResult[];
    };
  }
}

interface ScanResult {
  component: string;
  selector: string;
  element: Element;
  violations: AxeViolation[];
  instance?: unknown;
}

interface AxeViolation {
  id: string;
  impact: 'critical' | 'serious' | 'moderate' | 'minor';
  description: string;
  help: string;
  helpUrl: string;
  nodes: Array<{ target: string[]; html: string }>;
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

const componentClasses = {
  accordion: Accordion,
  carousel: Carousel,
  combobox: Combobox,
  commandPalette: CommandPalette,
  datePicker: DatePicker,
  dialog: Dialog,
  disclosure: Disclosure,
  dropdown: Dropdown,
  menuButton: MenuButton,
  modal: Modal,
  multiselectListbox: MultiselectListbox,
  reorderableList: ReorderableList,
  tabs: Tabs,
  toast: Toast,
  tooltip: Tooltip,
  treeView: TreeView,
};

let scanResults: ScanResult[] = [];
let axeCore: { default: { run: (element: Element, options: AxeRunOptions) => Promise<AxeResults> } } | null = null;

async function loadAxeCore() {
  if (!axeCore) {
    axeCore = await import('axe-core') as { default: { run: (element: Element, options: AxeRunOptions) => Promise<AxeResults> } };
  }
  return axeCore;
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
    const tatamiAttr = current.getAttribute('data-tatami-component');
    if (tatamiAttr) selector += `[data-tatami-component="${tatamiAttr}"]`;
    parts.unshift(selector);
    current = current.parentElement;
  }
  return parts.join(' > ');
}

async function runAxeCheck(element: Element): Promise<AxeViolation[]> {
  const axe = await loadAxeCore();
  try {
    const results: AxeResults = await axe.default.run(element, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] },
    });
    return results.violations.map((v): AxeViolation => ({
      id: v.id,
      impact: v.impact || 'minor',
      description: v.description,
      help: v.help,
      helpUrl: v.helpUrl,
      nodes: v.nodes.map((n) => ({ target: n.target, html: n.html })),
    }));
  } catch {
    return [];
  }
}

function findTatamiInstances(element: Element): Map<string, unknown> {
  const instances = new Map<string, unknown>();

  if (window.__tatamiComponents__) {
    for (const [key, value] of window.__tatamiComponents__) {
      if (value && typeof value === 'object' && 'container' in value) {
        const container = (value as { container?: Element }).container;
        if (container === element || container?.contains?.(element)) {
          instances.set(key, value);
        }
      }
    }
  }

  return instances;
}

export async function scanPage(): Promise<ScanResult[]> {
  const components = document.querySelectorAll('[data-tatami-component]');
  const results: ScanResult[] = [];

  for (const el of Array.from(components)) {
    const componentName = el.getAttribute('data-tatami-component');
    if (!componentName) continue;

    const violations = await runAxeCheck(el);
    const instances = findTatamiInstances(el);
    const instance = instances.get(componentName) || instances.values().next().value;

    results.push({
      component: componentName,
      selector: getUniqueSelector(el),
      element: el,
      violations,
      instance,
    });
  }

  scanResults = results;
  return results;
}

export function getScanResults(): ScanResult[] {
  return scanResults;
}

window.__tatamiScanner__ = { scan: scanPage, getResults: getScanResults };

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === 'GET_SCAN_RESULTS') {
    if (scanResults.length === 0) {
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
    } else {
      sendResponse({
        success: true,
        results: scanResults.map((r) => ({
          component: r.component,
          selector: r.selector,
          violations: r.violations,
        })),
      });
    }
    return true;
  }
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', scanPage);
} else {
  scanPage();
}