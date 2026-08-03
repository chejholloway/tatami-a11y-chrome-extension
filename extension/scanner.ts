import {
  Accordion,
  Carousel,
  Combobox,
  CommandPalette,
  DatePicker,
  Dialog,
  Disclosure,
  Dropdown,
  MenuButton,
  Modal,
  MultiselectListbox,
  ReorderableList,
  Tabs,
  Toast,
  Tooltip,
  TreeView,
} from "tatami-a11y";

declare global {
  interface Window {
    __tatamiComponents__: Map<string, unknown>;
    __tatamiScanner__: {
      scan: () => Promise<Array<ScanResult>>;
      getResults: () => Array<ScanResult>;
    };
  }
}

interface ScanResult {
  component: string;
  selector: string;
  element: Element;
  violations: Array<AxeViolation>;
  instance?: unknown;
}

interface AxeViolation {
  id: string;
  impact: "critical" | "serious" | "moderate" | "minor";
  description: string;
  help: string;
  helpUrl: string;
  nodes: Array<{ target: Array<string>; html: string }>;
}

interface AxeRunOptions {
  runOnly?: {
    type: "tag" | "rule";
    values: Array<string>;
  };
}

interface AxeNodeResult {
  target: Array<string>;
  html: string;
}

interface AxeViolationResult {
  id: string;
  impact: "critical" | "serious" | "moderate" | "minor" | null;
  description: string;
  help: string;
  helpUrl: string;
  nodes: Array<AxeNodeResult>;
}

interface AxeResults {
  violations: Array<AxeViolationResult>;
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
} as const;

let scanResults: Array<ScanResult> = [];
let axeCore: {
  default: { run: (element: Element, options: AxeRunOptions) => Promise<AxeResults> };
} | null = null;

async function loadAxeCore(): Promise<NonNullable<typeof axeCore>> {
  if (!axeCore) {
    axeCore = await import("axe-core");
  }
  return axeCore;
}

function buildSelectorPart(element: Element): string {
  let selectorPart = element.tagName.toLowerCase();
  if (element.className && typeof element.className === "string") {
    const classes = element.className
      .trim()
      .split(/\s+/)
      .filter((className) => className);
    if (classes.length) selectorPart += "." + classes.join(".");
  }
  const tatamiAttr = element.getAttribute("data-tatami-component");
  if (tatamiAttr) selectorPart += `[data-tatami-component="${tatamiAttr}"]`;
  return selectorPart;
}

// Walk the ancestor chain recursively so the selector reads top-down (body -> element)
function collectAncestorSelectors(element: Element | null): Array<string> {
  if (!element || element === document.body) return [];
  return [...collectAncestorSelectors(element.parentElement), buildSelectorPart(element)];
}

export function getUniqueSelector(element: Element): string {
  if (element.id) return `#${element.id}`;
  return collectAncestorSelectors(element).join(" > ");
}

export async function runAxeCheck(element: Element): Promise<Array<AxeViolation>> {
  const axe = await loadAxeCore();
  try {
    const results: AxeResults = await axe.default.run(element, {
      runOnly: {
        type: "tag",
        values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"],
      },
    });
    return results.violations.map(
      (violation): AxeViolation => ({
        id: violation.id,
        impact: violation.impact ?? "minor",
        description: violation.description,
        help: violation.help,
        helpUrl: violation.helpUrl,
        nodes: violation.nodes.map((node) => ({ target: node.target, html: node.html })),
      }),
    );
  } catch {
    return [];
  }
}

interface ContainerInfo {
  container?: Element;
}

function hasContainer(value: unknown): value is ContainerInfo {
  return value !== null && typeof value === "object" && Object.hasOwn(value, "container");
}

export function findTatamiInstances(element: Element): Map<string, unknown> {
  const instances = new Map<string, unknown>();

  if (window.__tatamiComponents__) {
    const componentName = element.getAttribute("data-tatami-component");
    if (componentName && window.__tatamiComponents__.has(componentName)) {
      const value = window.__tatamiComponents__.get(componentName);
      if (value) {
        instances.set(componentName, value);
      }
    }
  }

  return instances;
}

export async function scanPage(): Promise<Array<ScanResult>> {
  const components = document.querySelectorAll?.("[data-tatami-component]") ?? [];
  const scanPromises = Array.from(components).map(async (element): Promise<ScanResult | null> => {
    const componentName = element.getAttribute("data-tatami-component");
    if (!componentName) return null;
    const violations = await runAxeCheck(element);
    const instances = findTatamiInstances(element);
    const instance = instances.get(componentName) ?? instances.values().next().value;
    return {
      component: componentName,
      selector: getUniqueSelector(element),
      element,
      violations,
      instance,
    };
  });

  const results = (await Promise.all(scanPromises)).filter(
    (result): result is ScanResult => result !== null,
  );

  scanResults = results;
  return results;
}

export function getScanResults(): Array<ScanResult> {
  return scanResults;
}

window.__tatamiScanner__ = { scan: scanPage, getResults: getScanResults };

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === "GET_SCAN_RESULTS") {
    if (scanResults.length === 0) {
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
    } else {
      sendResponse({
        success: true,
        results: scanResults.map((result) => ({
          component: result.component,
          selector: result.selector,
          violations: result.violations,
        })),
      });
    }
    return true;
  }
});

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", scanPage);
} else {
  scanPage();
}
