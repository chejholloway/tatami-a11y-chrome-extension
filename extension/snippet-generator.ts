/**
 * A single accessibility violation reported by axe-core, normalized for the
 * extension. Consumed by {@link generateFixSnippet} to produce remediation
 * code.
 */
export interface Violation {
  id: string;
  impact: "critical" | "serious" | "moderate" | "minor";
  description: string;
  help: string;
  helpUrl: string;
  nodes: Array<{ target: Array<string>; html: string }>;
}

/**
 * A generated remediation snippet for a single violation. The `snippet` is a
 * copy-paste-ready block of code or markup; `language` tells the UI how to
 * render it.
 */
export interface FixSnippet {
  violationId: string;
  snippet: string;
  language: "javascript" | "typescript" | "html";
  description: string;
}

const FIX_TEMPLATES: Record<string, (violation: Violation) => FixSnippet> = {
  "color-contrast": (violation) => ({
    violationId: violation.id,
    language: "javascript",
    description: "Increase color contrast ratio to meet WCAG AA (4.5:1) or AAA (7:1)",
    snippet: `// Fix for: ${violation.id} (${violation.impact})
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
  }),

  keyboard: (violation) => ({
    violationId: violation.id,
    language: "javascript",
    description: "Make interactive element keyboard accessible",
    snippet: `// Fix for: ${violation.id} (${violation.impact})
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
  }),

  "aria-required-attr": (violation) => ({
    violationId: violation.id,
    language: "javascript",
    description: "Add required ARIA attribute for accessibility",
    snippet: `// Fix for: ${violation.id} (${violation.impact})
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
  }),

  "aria-valid-attr": (violation) => ({
    violationId: violation.id,
    language: "javascript",
    description: "Fix invalid ARIA attribute",
    snippet: `// Fix for: ${violation.id} (${violation.impact})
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
  }),

  label: (violation) => ({
    violationId: violation.id,
    language: "html",
    description: "Associate label with form control",
    snippet: `<!-- Fix for: ${violation.id} (${violation.impact}) -->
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
  }),

  "heading-order": (violation) => ({
    violationId: violation.id,
    language: "html",
    description: "Fix heading hierarchy - no skipped levels",
    snippet: `<!-- Fix for: ${violation.id} (${violation.impact}) -->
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
  }),

  "image-alt": (violation) => ({
    violationId: violation.id,
    language: "html",
    description: "Add alt text to images",
    snippet: `<!-- Fix for: ${violation.id} (${violation.impact}) -->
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
  }),

  "landmark-one-main": (violation) => ({
    violationId: violation.id,
    language: "html",
    description: "Ensure exactly one main landmark per page",
    snippet: `<!-- Fix for: ${violation.id} (${violation.impact}) -->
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
  }),

  region: (violation) => ({
    violationId: violation.id,
    language: "html",
    description: "Add landmark region with accessible name",
    snippet: `<!-- Fix for: ${violation.id} (${violation.impact}) -->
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
  }),
};

/**
 * Builds a remediation snippet for a given violation. Uses a curated template
 * per known axe rule id; unknown rules fall back to a generic "TODO" snippet
 * that still embeds the violation details so nothing is lost.
 *
 * @param violation - The violation to generate a fix for. `help`, `helpUrl`
 *   and `nodes[0].html` are surfaced in the snippet for context.
 * @returns A `FixSnippet` whose `snippet` is always a non-empty string.
 */
export function generateFixSnippet(violation: Violation): FixSnippet {
  const generator = FIX_TEMPLATES[violation.id];
  if (generator) return generator(violation);

  return {
    violationId: violation.id,
    language: "javascript",
    description: violation.help,
    snippet: `// Fix for: ${violation.id} (${violation.impact})
// ${violation.help}
// WCAG Reference: ${violation.helpUrl}
// Affected element: ${violation.nodes[0]?.html || "unknown"}

// TODO: Implement fix based on violation details
// 1. Identify the specific accessibility issue
// 2. Apply the appropriate ARIA/HTML fix
// 3. Test with screen reader and keyboard

console.log('Fix needed for:', '${violation.id}');`,
  };
}

/**
 * Returns a mapping of every supported axe rule `id` to a sample remediation
 * snippet, built against a placeholder violation. Useful for listing the
 * capabilities of the generator in configuration or documentation UIs.
 *
 * @returns A record keyed by violation id whose values are code/text snippets.
 */
export function getAllFixTemplates(): Record<string, string> {
  return Object.fromEntries(
    Object.entries(FIX_TEMPLATES).map(([id, generator]) => [
      id,
      generator({
        id,
        impact: "minor",
        description: "",
        help: "",
        helpUrl: "",
        nodes: [],
      }).snippet,
    ]),
  );
}
