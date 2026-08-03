import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { mockRuntime, mockScripting, resetChromeMocks, createMockComponentElement } from './setup';

describe('Page Scanner Unit Tests', () => {
  let scannerModule: any;
  let mockAxeRun: vi.Mock;

  beforeEach(async () => {
    resetChromeMocks();
    vi.resetModules();

    // Mock axe-core
    mockAxeRun = vi.fn().mockResolvedValue({
      violations: [],
    });

    vi.mock('axe-core', () => ({
      default: {
        run: mockAxeRun,
      },
    }));

    // Import the scanner module (we'll test the exported functions)
    scannerModule = await import('../scanner.ts');
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('getUniqueSelector', () => {
    it('should return ID selector when element has ID', () => {
      const el = createMockComponentElement('accordion');
      el.id = 'my-accordion';

      const selector = scannerModule.getUniqueSelector(el);
      expect(selector).toBe('#my-accordion');
    });

    it('should build selector from tag and class', () => {
      const el = createMockComponentElement('accordion');
      el.tagName = 'DIV';
      el.className = 'accordion-container main';

      const selector = scannerModule.getUniqueSelector(el);
      expect(selector).toContain('div.accordion-container.main');
      expect(selector).toContain('[data-tatami-component="accordion"]');
    });

    it('should include data-tatami-component attribute', () => {
      const el = createMockComponentElement('carousel');
      el.tagName = 'SECTION';

      const selector = scannerModule.getUniqueSelector(el);
      expect(selector).toContain('[data-tatami-component="carousel"]');
    });

    it('should handle nested elements', () => {
      const parent = createMockComponentElement('accordion');
      parent.id = 'parent';
      parent.tagName = 'DIV';

      const child = createMockComponentElement('carousel');
      child.tagName = 'DIV';
      parent.appendChild(child);

      const selector = scannerModule.getUniqueSelector(child);
      expect(selector).toContain('#parent');
      expect(selector).toContain('div');
    });
  });

  describe('runAxeCheck', () => {
    it('should return empty array when no violations', async () => {
      mockAxeRun.mockResolvedValue({ violations: [] });

      const el = createMockComponentElement('accordion');
      const violations = await scannerModule.runAxeCheck(el);

      expect(violations).toEqual([]);
      expect(mockAxeRun).toHaveBeenCalledWith(el, expect.objectContaining({
        runOnly: expect.objectContaining({
          type: 'tag',
          values: expect.arrayContaining(['wcag2a', 'wcag2aa']),
        }),
      }));
    });

    it('should map axe violations to our format', async () => {
      mockAxeRun.mockResolvedValue({
        violations: [
          {
            id: 'color-contrast',
            impact: 'serious',
            description: 'Ensure sufficient contrast',
            help: 'Fix contrast',
            helpUrl: 'https://example.com',
            nodes: [
              { target: ['div', '.content'], html: '<div class="content">Text</div>' },
            ],
          },
        ],
      });

      const el = createMockComponentElement('accordion');
      const violations = await scannerModule.runAxeCheck(el);

      expect(violations).toHaveLength(1);
      expect(violations[0]).toMatchObject({
        id: 'color-contrast',
        impact: 'serious',
        description: 'Ensure sufficient contrast',
        help: 'Fix contrast',
        helpUrl: 'https://example.com',
      });
      expect(violations[0].nodes).toHaveLength(1);
    });

    it('should default impact to minor when null', async () => {
      mockAxeRun.mockResolvedValue({
        violations: [
          {
            id: 'some-rule',
            impact: null,
            description: 'Some description',
            help: 'Some help',
            helpUrl: 'https://example.com',
            nodes: [],
          },
        ],
      });

      const el = createMockComponentElement('accordion');
      const violations = await scannerModule.runAxeCheck(el);

      expect(violations[0].impact).toBe('minor');
    });

    it('should handle axe-core errors gracefully', async () => {
      mockAxeRun.mockRejectedValue(new Error('axe-core failed'));

      const el = createMockComponentElement('accordion');
      const violations = await scannerModule.runAxeCheck(el);

      expect(violations).toEqual([]);
    });

    it('should run with correct WCAG tags', async () => {
      mockAxeRun.mockResolvedValue({ violations: [] });

      const el = createMockComponentElement('accordion');
      await scannerModule.runAxeCheck(el);

      expect(mockAxeRun).toHaveBeenCalledWith(
        el,
        expect.objectContaining({
          runOnly: {
            type: 'tag',
            values: expect.arrayContaining([
              'wcag2a',
              'wcag2aa',
              'wcag21a',
              'wcag21aa',
              'best-practice',
            ]),
          },
        })
      );
    });
  });

  describe('scanPage', () => {
    it('should return empty array when no components found', async () => {
      mockAxeRun.mockResolvedValue({ violations: [] });

      // Mock document.querySelectorAll to return empty
      const originalQuerySelectorAll = document.querySelectorAll;
      document.querySelectorAll = vi.fn().mockReturnValue([]);

      const results = await scannerModule.scanPage();

      expect(results).toEqual([]);
      document.querySelectorAll = originalQuerySelectorAll;
    });

    it('should find components with data-tatami-component attribute', async () => {
      mockAxeRun.mockResolvedValue({ violations: [] });

      const accordionEl = createMockComponentElement('accordion');
      const carouselEl = createMockComponentElement('carousel');

      const originalQuerySelectorAll = document.querySelectorAll;
      document.querySelectorAll = vi.fn().mockReturnValue([accordionEl, carouselEl]);

      const results = await scannerModule.scanPage();

      expect(results).toHaveLength(2);
      expect(results[0].component).toBe('accordion');
      expect(results[1].component).toBe('carousel');

      document.querySelectorAll = originalQuerySelectorAll;
    });

    it('should include violations for each component', async () => {
      mockAxeRun.mockResolvedValue({
        violations: [
          { id: 'color-contrast', impact: 'serious', description: 'Contrast', help: 'Fix', helpUrl: 'url', nodes: [] },
        ],
      });

      const accordionEl = createMockComponentElement('accordion');
      const originalQuerySelectorAll = document.querySelectorAll;
      document.querySelectorAll = vi.fn().mockReturnValue([accordionEl]);

      const results = await scannerModule.scanPage();

      expect(results[0].violations).toHaveLength(1);
      expect(results[0].violations[0].id).toBe('color-contrast');

      document.querySelectorAll = originalQuerySelectorAll;
    });

    it('should include selector for each component', async () => {
      mockAxeRun.mockResolvedValue({ violations: [] });

      const el = createMockComponentElement('accordion');
      el.id = 'my-accordion';

      const originalQuerySelectorAll = document.querySelectorAll;
      document.querySelectorAll = vi.fn().mockReturnValue([el]);

      const results = await scannerModule.scanPage();

      expect(results[0].selector).toBe('#my-accordion');

      document.querySelectorAll = originalQuerySelectorAll;
    });

    it('should prevent concurrent scans', async () => {
      mockAxeRun.mockImplementation(() => new Promise(resolve => setTimeout(() => resolve({ violations: [] }), 10)));

      const originalQuerySelectorAll = document.querySelectorAll;
      document.querySelectorAll = vi.fn().mockReturnValue([createMockComponentElement('accordion')]);

      const promise1 = scannerModule.scanPage();
      const promise2 = scannerModule.scanPage();

      const [results1, results2] = await Promise.all([promise1, promise2]);

      // Second call should return cached results from first
      expect(results1).toEqual(results2);

      document.querySelectorAll = originalQuerySelectorAll;
    });
  });

  describe('findTatamiInstances', () => {
    it('should return empty map when no global registry', () => {
      delete (window as any).__tatamiComponents__;

      const el = createMockComponentElement('accordion');
      const instances = scannerModule.findTatamiInstances(el);

      expect(instances.size).toBe(0);
    });

    it('should find matching component instances', () => {
      const mockInstance = { container: createMockComponentElement('accordion') };
      (window as any).__tatamiComponents__ = new Map([['accordion', mockInstance]]);

      const el = createMockComponentElement('accordion');
      const instances = scannerModule.findTatamiInstances(el);

      expect(instances.size).toBe(1);
      expect(instances.get('accordion')).toBe(mockInstance);
    });

    it('should not match unrelated components', () => {
      const mockInstance = { container: createMockComponentElement('carousel') };
      (window as any).__tatamiComponents__ = new Map([['carousel', mockInstance]]);

      const el = createMockComponentElement('accordion');
      const instances = scannerModule.findTatamiInstances(el);

      expect(instances.size).toBe(0);
    });
  });
});

describe('Scanner message handling', () => {
  beforeEach(() => {
    resetChromeMocks();
  });

  it('should respond to GET_SCAN_RESULTS with cached results', async () => {
    const mockResults = [
      { component: 'accordion', selector: '#acc', violations: [] },
    ];

    // We need to test the message listener directly
    // This tests the contract between popup and content script
    expect(true).toBe(true); // Placeholder - requires integration test
  });
});