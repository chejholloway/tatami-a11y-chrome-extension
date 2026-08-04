/**
 * Metadata for a single quick link rendered in the popup's links panel.
 * `icon` maps to a key in {@link ICONS}; when absent the `book` icon is used.
 */
export interface QuickLink {
  id: string;
  label: string;
  url: string;
  description: string;
  icon?: string;
}

/**
 * The curated set of quick links shown in the popup, pointing to the tatami
 * storybook, docs, demos and the source repository.
 */
export const QUICK_LINKS: Array<QuickLink> = [
  {
    id: "storybook",
    label: "Storybook",
    url: "https://tatami-a11y-storybook.surge.sh",
    description: "Interactive component playground with a11y tests",
    icon: "storybook",
  },
  {
    id: "docs",
    label: "Documentation",
    url: "https://tatami-a11y-docs.surge.sh",
    description: "API reference, guides, and best practices",
    icon: "book",
  },
  {
    id: "demo",
    label: "Live Demo",
    url: "https://tatami-a11y-demo.surge.sh",
    description: "See all components in action",
    icon: "play",
  },
  {
    id: "astro",
    label: "Astro Demo",
    url: "https://tatami-a11y-astro.surge.sh",
    description: "Astro framework integration example",
    icon: "astro",
  },
  {
    id: "github",
    label: "GitHub Repository",
    url: "https://github.com/chejholloway/tatami-a11y",
    description: "Source code, issues, and contributions",
    icon: "github",
  },
  {
    id: "npm",
    label: "npm Package",
    url: "https://www.npmjs.com/package/tatami-a11y",
    description: "Install: npm install tatami-a11y",
    icon: "npm",
  },
];

/**
 * Inline SVG icon markup keyed by icon name. Referenced via a link's `icon`
 * property and injected as raw HTML by {@link createQuickLinksPanel}.
 */
export const ICONS: Record<string, string> = {
  storybook: `<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.5L19.5 9 12 13.5 4.5 9 12 4.5zM5 9.5l7 3.5 7-3.5v7l-7 3.5-7-3.5v-7z"/></svg>`,
  book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 17H20"/><path d="M6.5 17H20"/><path d="M6.5 17v-5.5A2.5 2.5 0 0 1 9 9H20"/></svg>`,
  play: `<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M8 5v14l11-7z"/></svg>`,
  astro: `<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 2L2 7v10l10 5 10-5V7L12 2zm-1 14v-4l-3-2v4l3 2zm2-14v4l3 2v-4l-3-2z"/></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>`,
  npm: `<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.521 17.34c-.51.27-1.087.415-1.712.415-.962 0-1.727-.463-2.12-1.195l-1.427 1.283c.715.783 1.704 1.402 2.84 1.402 2.42 0 4.167-1.47 4.78-3.452.143-.47.212-.975.212-1.512 0-1.13-.36-2.015-1.39-2.695l1.485-1.49c-.438-.47-1.008-.79-1.625-.79-.765 0-1.475.23-2.04.78L9.357 7.66c.79-.86 2.08-1.545 3.57-1.545 2.565 0 4.292 1.463 4.785 3.537.16.6.16 1.234 0 1.847-.212.61-.437 1.16-.774 1.675l-1.376 1.388z"/></svg>`,
};

/**
 * Builds the quick-links panel DOM element. Each link opens in a new tab with
 * the external-link affordance and description text from {@link QUICK_LINKS}.
 *
 * @returns The assembled panel element, ready to be mounted.
 */
export function createQuickLinksPanel(): HTMLElement {
  const panel = document.createElement("div");
  panel.className = "quick-links-panel";
  panel.innerHTML = QUICK_LINKS.map(
    (link) => `
    <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="quick-link" title="${escapeHtml(link.description)}">
      <span class="quick-link-icon">${ICONS[link.icon ?? "book"] || ""}</span>
      <div class="quick-link-info">
        <span class="quick-link-label">${escapeHtml(link.label)}</span>
        <span class="quick-link-desc">${escapeHtml(link.description)}</span>
      </div>
      <svg class="quick-link-external" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
    </a>
  `,
  ).join("");
  return panel;
}

/**
 * Injects the quick-links panel stylesheet into the current document. Safe to
 * call repeatedly; the style element is only added once (keyed by id).
 */
export function injectQuickLinksStyles(): void {
  if (document.getElementById("quick-links-styles")) return;

  const style = document.createElement("style");
  style.id = "quick-links-styles";
  style.textContent = `
    .quick-links-panel {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 8px 0;
    }
    .quick-link {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 12px;
      background: #fafafa;
      border: 1px solid #e5e5e5;
      border-radius: 8px;
      text-decoration: none;
      color: #1a1a1a;
      transition: background 0.15s, border-color 0.15s, transform 0.1s;
    }
    .quick-link:hover {
      background: #f0f4ff;
      border-color: #dbeafe;
      transform: translateX(2px);
    }
    .quick-link:active { transform: translateX(0); }
    .quick-link-icon {
      flex-shrink: 0;
      width: 36px; height: 36px;
      display: flex; align-items: center; justify-content: center;
      background: #fff; border: 1px solid #e5e5e5; border-radius: 8px;
      color: #2563eb;
    }
    .quick-link-info {
      flex: 1; min-width: 0;
      display: flex; flex-direction: column; gap: 2px;
    }
    .quick-link-label {
      font-weight: 600; font-size: 13px; color: #111;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .quick-link-desc {
      font-size: 11px; color: #666;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .quick-link-external {
      flex-shrink: 0; color: #999; opacity: 0;
      transition: opacity 0.15s;
    }
    .quick-link:hover .quick-link-external { opacity: 1; }
  `;
  document.head.appendChild(style);
}

/**
 * Escapes HTML metacharacters in a string so it is safe to embed in markup.
 *
 * @param text - The raw string to escape.
 * @returns The escaped string with `& < > " '` replaced by entities.
 */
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
