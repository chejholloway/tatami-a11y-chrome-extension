export interface AuditPanelOptions {
  container: HTMLElement;
  onInspect?: (selector: string) => void;
  onCopyFix?: (snippet: string) => void;
}

interface Violation {
  id: string;
  impact: 'critical' | 'serious' | 'moderate' | 'minor';
  description: string;
  help: string;
  helpUrl: string;
  nodes: Array<{ target: string[]; html: string }>;
}

interface ComponentResult {
  component: string;
  selector: string;
  violations: Violation[];
}

export class AuditPanel {
  private container: HTMLElement;
  private onInspect?: (selector: string) => void;
  private onCopyFix?: (snippet: string) => void;
  private results: ComponentResult[] = [];

  constructor(options: AuditPanelOptions) {
    this.container = options.container;
    this.onInspect = options.onInspect;
    this.onCopyFix = options.onCopyFix;
    this.render();
  }

  setResults(results: ComponentResult[]): void {
    this.results = results;
    this.render();
  }

  private render(): void {
    if (this.results.length === 0) {
      this.container.innerHTML = `
        <div class="audit-empty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>
          </svg>
          <p>No tatami-a11y components found</p>
          <button class="audit-btn audit-btn-primary" id="rescanBtn">Scan Page</button>
        </div>
      `;
      this.container.querySelector('#rescanBtn')?.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('tatami-a11y:rescan'));
      });
      return;
    }

    this.container.innerHTML = this.results.map(result => `
      <div class="audit-component" data-selector="${escapeHtml(result.selector)}">
        <div class="audit-component-header">
          <span class="audit-component-name">${escapeHtml(result.component)}</span>
          <span class="audit-violation-count ${getMaxImpactClass(result.violations)}">
            ${result.violations.length} violation${result.violations.length !== 1 ? 's' : ''}
          </span>
        </div>
        ${result.violations.length > 0 ? `
          <div class="audit-violations">
            ${result.violations.map(v => `
              <div class="audit-violation">
                <div class="audit-violation-header">
                  <span class="audit-impact-badge ${v.impact}">${v.impact}</span>
                  <span class="audit-violation-title">${escapeHtml(v.description)}</span>
                </div>
                <p class="audit-violation-help">${escapeHtml(v.help)}</p>
                <div class="audit-violation-actions">
                  <button class="audit-btn audit-btn-primary copy-fix" data-violation='${escapeHtml(JSON.stringify(v))}'>Copy Fix</button>
                  <button class="audit-btn audit-btn-secondary inspect" data-selector="${escapeHtml(result.selector)}">Inspect</button>
                  <a class="audit-btn audit-btn-link" href="${v.helpUrl}" target="_blank">WCAG Reference</a>
                </div>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `).join('');

    this.container.querySelectorAll('.copy-fix').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const violation = JSON.parse((e.currentTarget as HTMLElement).dataset.violation!);
        const snippet = generateFixSnippet(violation);
        this.onCopyFix?.(snippet);
        const original = (e.currentTarget as HTMLElement).textContent;
        (e.currentTarget as HTMLElement).textContent = 'Copied!';
        setTimeout(() => { (e.currentTarget as HTMLElement).textContent = original; }, 1500);
      });
    });

    this.container.querySelectorAll('.inspect').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const selector = (e.currentTarget as HTMLElement).dataset.selector!;
        this.onInspect?.(selector);
      });
    });
  }
}

function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, c => ({
    '&': '&', '<': '<', '>': '>', '"': '"', "'": '\''
  })[c]!);
}

function getMaxImpactClass(violations: Violation[]): string {
  if (violations.length === 0) return 'none';
  const order: Record<'critical' | 'serious' | 'moderate' | 'minor', number> = { critical: 4, serious: 3, moderate: 2, minor: 1 };
  return violations.reduce((max, v) => order[v.impact] > order[max] ? v.impact : max, 'minor' as 'critical' | 'serious' | 'moderate' | 'minor');
}

function generateFixSnippet(violation: Violation): string {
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

  return fixes[violation.id] || `// Fix for: ${violation.id}
// ${violation.help}
// WCAG: ${violation.helpUrl}
// Impact: ${violation.impact}
// Element: ${violation.nodes[0]?.html || 'unknown'}

// TODO: Implement fix based on violation details
console.log('Fix needed for:', '${violation.id}');`;
}