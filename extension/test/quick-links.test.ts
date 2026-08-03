import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('Quick Links Unit Tests', () => {
  let container: HTMLElement;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    vi.resetModules();
  });

  afterEach(() => {
    document.body.removeChild(container);
    vi.clearAllMocks();
  });

  describe('QUICK_LINKS constant', () => {
    it('should have 6 quick links', async () => {
      const { QUICK_LINKS } = await import('../quick-links.ts');
      expect(QUICK_LINKS).toHaveLength(6);
    });

    it('should have storybook link', async () => {
      const { QUICK_LINKS } = await import('../quick-links.ts');
      const storybook = QUICK_LINKS.find(l => l.id === 'storybook');
      expect(storybook).toBeDefined();
      expect(storybook!.label).toBe('Storybook');
      expect(storybook!.url).toBe('https://tatami-a11y-storybook.surge.sh');
      expect(storybook!.description).toContain('playground');
    });

    it('should have docs link', async () => {
      const { QUICK_LINKS } = await import('../quick-links.ts');
      const docs = QUICK_LINKS.find(l => l.id === 'docs');
      expect(docs).toBeDefined();
      expect(docs!.label).toBe('Documentation');
      expect(docs!.url).toBe('https://tatami-a11y-docs.surge.sh');
    });

    it('should have demo link', async () => {
      const { QUICK_LINKS } = await import('../quick-links.ts');
      const demo = QUICK_LINKS.find(l => l.id === 'demo');
      expect(demo).toBeDefined();
      expect(demo!.label).toBe('Live Demo');
      expect(demo!.url).toBe('https://tatami-a11y-demo.surge.sh');
    });

    it('should have astro demo link', async () => {
      const { QUICK_LINKS } = await import('../quick-links.ts');
      const astro = QUICK_LINKS.find(l => l.id === 'astro');
      expect(astro).toBeDefined();
      expect(astro!.label).toBe('Astro Demo');
      expect(astro!.url).toBe('https://tatami-a11y-astro.surge.sh');
    });

    it('should have github link', async () => {
      const { QUICK_LINKS } = await import('../quick-links.ts');
      const github = QUICK_LINKS.find(l => l.id === 'github');
      expect(github).toBeDefined();
      expect(github!.label).toBe('GitHub Repository');
      expect(github!.url).toBe('https://github.com/chejholloway/tatami-a11y');
    });

    it('should have npm link', async () => {
      const { QUICK_LINKS } = await import('../quick-links.ts');
      const npm = QUICK_LINKS.find(l => l.id === 'npm');
      expect(npm).toBeDefined();
      expect(npm!.label).toBe('npm Package');
      expect(npm!.url).toBe('https://www.npmjs.com/package/tatami-a11y');
    });

    it('should have unique ids', async () => {
      const { QUICK_LINKS } = await import('../quick-links.ts');
      const ids = QUICK_LINKS.map(l => l.id);
      expect(new Set(ids).size).toBe(ids.length);
    });

    it('should have all required properties', async () => {
      const { QUICK_LINKS } = await import('../quick-links.ts');
      QUICK_LINKS.forEach(link => {
        expect(link.id).toBeDefined();
        expect(link.label).toBeDefined();
        expect(link.url).toBeDefined();
        expect(link.description).toBeDefined();
        expect(link.url).toMatch(/^https?:\/\//);
      });
    });
  });

  describe('createQuickLinksPanel', () => {
    it('should create panel element with all links', async () => {
      const { createQuickLinksPanel } = await import('../quick-links.ts');
      const panel = createQuickLinksPanel();

      expect(panel).toBeInstanceOf(HTMLElement);
      expect(panel.className).toBe('quick-links-panel');

      const links = panel.querySelectorAll('.quick-link');
      expect(links).toHaveLength(6);
    });

    it('should have correct href for each link', async () => {
      const { createQuickLinksPanel, QUICK_LINKS } = await import('../quick-links.ts');
      const panel = createQuickLinksPanel();

      const links = panel.querySelectorAll('.quick-link') as NodeListOf<HTMLAnchorElement>;
      QUICK_LINKS.forEach((link, index) => {
        // Browser normalizes href - accept both with and without trailing slash
        expect([link.url, link.url + '/']).toContain(links[index].href);
        expect(links[index].target).toBe('_blank');
        expect(links[index].rel).toBe('noopener noreferrer');
      });
    });

    it('should display label and description', async () => {
      const { createQuickLinksPanel, QUICK_LINKS } = await import('../quick-links.ts');
      const panel = createQuickLinksPanel();

      QUICK_LINKS.forEach((link, index) => {
        const linkEl = panel.querySelectorAll('.quick-link')[index];
        const label = linkEl.querySelector('.quick-link-label')?.textContent;
        const desc = linkEl.querySelector('.quick-link-desc')?.textContent;
        expect(label).toBe(link.label);
        expect(desc).toBe(link.description);
      });
    });

    it('should have icon for each link', async () => {
      const { createQuickLinksPanel, QUICK_LINKS } = await import('../quick-links.ts');
      const panel = createQuickLinksPanel();

      QUICK_LINKS.forEach((link, index) => {
        const linkEl = panel.querySelectorAll('.quick-link')[index];
        const icon = linkEl.querySelector('.quick-link-icon');
        expect(icon).toBeTruthy();
        expect(icon?.innerHTML).toContain('svg');
      });
    });

    it('should have external link indicator', async () => {
      const { createQuickLinksPanel } = await import('../quick-links.ts');
      const panel = createQuickLinksPanel();

      const externalIcons = panel.querySelectorAll('.quick-link-external');
      expect(externalIcons).toHaveLength(6);
    });

    it('should escape HTML in label and description', async () => {
      // This would require modifying QUICK_LINKS, so we test the escapeHtml function
      const { escapeHtml } = await import('../quick-links.ts');

      const amp = ['&', 'amp;'].join('');
      const lt = ['&', 'lt;'].join('');
      const gt = ['&', 'gt;'].join('');
      const quot = ['&', 'quot;'].join('');
      const apos = ['&', '#39;'].join('');

      expect(escapeHtml('<script>alert(1)</script>')).toBe(`${lt}script${gt}alert(1)${lt}/script${gt}`);
      expect(escapeHtml('Tom & Jerry')).toBe(`Tom ${amp} Jerry`);
      expect(escapeHtml('"quoted"')).toBe(`${quot}quoted${quot}`);
      expect(escapeHtml("'single'")).toBe(`${apos}single${apos}`);
    });
  });

  describe('injectQuickLinksStyles', () => {
    it('should inject styles into document head', async () => {
      const { injectQuickLinksStyles } = await import('../quick-links.ts');

      // Remove any existing styles
      const existing = document.getElementById('quick-links-styles');
      if (existing) existing.remove();

      injectQuickLinksStyles();

      const styleEl = document.getElementById('quick-links-styles');
      expect(styleEl).toBeTruthy();
      expect(styleEl?.tagName).toBe('STYLE');
      expect(styleEl?.textContent).toContain('.quick-links-panel');
      expect(styleEl?.textContent).toContain('.quick-link');
    });

    it('should not inject duplicate styles', async () => {
      const { injectQuickLinksStyles } = await import('../quick-links.ts');

      injectQuickLinksStyles();
      injectQuickLinksStyles();

      const styles = document.querySelectorAll('#quick-links-styles');
      expect(styles).toHaveLength(1);
    });

    it('should contain all required CSS classes', async () => {
      const { injectQuickLinksStyles } = await import('../quick-links.ts');

      const existing = document.getElementById('quick-links-styles');
      if (existing) existing.remove();

      injectQuickLinksStyles();

      const styleEl = document.getElementById('quick-links-styles') as HTMLStyleElement;
      const css = styleEl.textContent || '';

      expect(css).toContain('.quick-links-panel');
      expect(css).toContain('.quick-link');
      expect(css).toContain('.quick-link-icon');
      expect(css).toContain('.quick-link-info');
      expect(css).toContain('.quick-link-label');
      expect(css).toContain('.quick-link-desc');
      expect(css).toContain('.quick-link-external');
      expect(css).toContain(':hover');
      expect(css).toContain('transform: translateX(2px)');
    });
  });

  describe('ICONS', () => {
    it('should have SVG icons for all link types', async () => {
      const { ICONS } = await import('../quick-links.ts');

      expect(ICONS.storybook).toContain('<svg');
      expect(ICONS.book).toContain('<svg');
      expect(ICONS.play).toContain('<svg');
      expect(ICONS.astro).toContain('<svg');
      expect(ICONS.github).toContain('<svg');
      expect(ICONS.npm).toContain('<svg');
    });

    it('should have valid SVG markup', async () => {
      const { ICONS } = await import('../quick-links.ts');

      Object.values(ICONS).forEach(svg => {
        expect(svg).toContain('<svg');
        expect(svg).toContain('</svg>');
        expect(svg).toContain('viewBox=');
      });
    });
  });
});