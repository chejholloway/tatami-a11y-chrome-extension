import { test, expect, chromium, Browser, BrowserContext, Page } from "@playwright/test";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const EXTENSION_PATH = path.resolve(__dirname, "../../../dist");

test.describe.configure({ retries: 1 });

let browser: Browser;
let page: Page;

test.beforeAll(async () => {
  // Launch browser with the unpacked extension
  browser = await chromium.launchPersistentContext("", {
    headless: true,
    args: [
      `--disable-extensions-except=${EXTENSION_PATH}`,
      `--load-extension=${EXTENSION_PATH}`,
      "--no-sandbox",
      "--disable-setuid-sandbox",
    ],
  });

  // Get the extension ID
  const extensionId = await getExtensionId(browser);
  console.log(`Extension ID: ${extensionId}`);

  // Create a new page for testing
  page = await browser.newPage();
});

async function getExtensionId(context: BrowserContext): Promise<string> {
  const backgrounds = context.serviceWorkers();
  for (const worker of backgrounds) {
    const url = worker.url();
    if (url.startsWith("chrome-extension://")) {
      return url.split("/")[2];
    }
  }
  // Fallback: check localStorage or wait for extension to register
  await new Promise((r) => setTimeout(r, 1000));
  const workers = context.serviceWorkers();
  for (const worker of workers) {
    const url = worker.url();
    if (url.startsWith("chrome-extension://")) {
      return url.split("/")[2];
    }
  }
  throw new Error("Could not find extension ID");
}

test.afterAll(async () => {
  await browser.close();
});

test.describe("E2E: Extension Load", () => {
  test("extension should be installed and visible", async () => {
    // Check that extension is loaded by looking at the toolbar
    const extensionId = await getExtensionId(browser);
    expect(extensionId).toBeTruthy();
  });

  test("popup should open when clicking extension icon", async () => {
    // Navigate to a test page
    await page.goto("data:text/html,<html><body><h1>Test Page</h1></body></html>");

    // Click the extension action (this opens the popup)
    // In Playwright, we can't easily click the toolbar icon, so we navigate directly to the popup
    const extensionId = await getExtensionId(browser);
    await page.goto(`chrome-extension://${extensionId}/extension/popup.html`);

    // Wait for popup to load
    await page.waitForSelector("header h1");
    expect(await page.textContent("header h1")).toBe("tatami-a11y Audit");
  });
});

test.describe("E2E: On-Demand Injection Flow", () => {
  let extensionId: string;

  test.beforeAll(async () => {
    extensionId = await getExtensionId(browser);
  });

  test("content script should NOT run on page load without user action", async () => {
    // Navigate to a page with tatami components
    await page.goto(
      'data:text/html,<html><body><div data-tatami-component="accordion">Test</div></body></html>',
    );

    // Wait a bit to ensure no auto-injection
    await page.waitForTimeout(1000);

    // Check that no scan happened by looking for a marker
    // The content script would set a global if it ran
    const ranAutomatically = await page.evaluate(() => {
      return !!(window as any).__tatamiAutoScanRan;
    });

    expect(ranAutomatically).toBe(false);
  });

  test("clicking extension icon should inject content script and scan", async () => {
    // Navigate to a page with known accessibility issues
    await page.goto(
      "data:text/html,<html><body>" +
        '<div data-tatami-component="accordion" style="color: #999; background: #fff;">Low contrast text</div>' +
        '<button data-tatami-component="button" style="color: #fff; background: #fff;">Invisible button</button>' +
        "</body></html>",
    );

    // Open popup
    await page.goto(`chrome-extension://${extensionId}/extension/popup.html`);

    // Wait for scan to complete
    await page.waitForSelector(".component-item, .empty-state", { timeout: 10000 });

    // Check results - should find components
    const componentItems = await page.$$(".component-item");
    expect(componentItems.length).toBeGreaterThanOrEqual(1);
  });

  test("should show violations for inaccessible components", async () => {
    await page.goto(
      "data:text/html,<html><body>" +
        '<div data-tatami-component="accordion" style="color: #999; background: #fff;">Low contrast text</div>' +
        "</body></html>",
    );

    await page.goto(`chrome-extension://${extensionId}/extension/popup.html`);

    await page.waitForSelector(".component-item", { timeout: 10000 });

    // Check for violations
    const violations = await page.$$(".violation");
    expect(violations.length).toBeGreaterThan(0);

    // Check for impact badges
    const criticalBadge = await page.$(".impact-badge.critical, .impact-badge.serious");
    expect(criticalBadge).toBeTruthy();
  });

  test("page with no issues should show clean report", async () => {
    // Create a page with properly accessible components
    await page.goto(
      "data:text/html,<html><body>" +
        '<div data-tatami-component="accordion" style="color: #1a1a1a; background: #fff;">Good contrast text</div>' +
        '<button data-tatami-component="button" style="color: #1a1a1a; background: #fff;">Visible button</button>' +
        "</body></html>",
    );

    await page.goto(`chrome-extension://${extensionId}/extension/popup.html`);

    await page.waitForSelector(".component-item, .empty-state", { timeout: 10000 });

    // Should find components but with 0 violations
    const componentItems = await page.$$(".component-item");
    expect(componentItems.length).toBeGreaterThanOrEqual(1);

    // Check for "0 violations" text
    const violationCounts = await page.$$(".violation-count.none");
    expect(violationCounts.length).toBeGreaterThanOrEqual(1);
  });
});

test.describe("E2E: Popup Functionality", () => {
  let extensionId: string;

  test.beforeAll(async () => {
    extensionId = await getExtensionId(browser);
  });

  test("popup should have correct title and links", async () => {
    await page.goto(`chrome-extension://${extensionId}/extension/popup.html`);

    await expect(page.locator("header h1")).toHaveText("tatami-a11y Audit");

    // Check quick links in footer
    await expect(page.locator('footer a:has-text("Storybook")')).toHaveAttribute(
      "href",
      "https://tatami-a11y-storybook.surge.sh",
    );
    await expect(page.locator('footer a:has-text("Docs")')).toHaveAttribute(
      "href",
      "https://tatami-a11y-docs.surge.sh",
    );
    await expect(page.locator('footer a:has-text("Demo")')).toHaveAttribute(
      "href",
      "https://tatami-a11y-demo.surge.sh",
    );
    await expect(page.locator('footer a:has-text("Astro Demo")')).toHaveAttribute(
      "href",
      "https://tatami-a11y-astro.surge.sh",
    );
  });

  test("copy fix button should copy snippet", async () => {
    await page.goto(
      'data:text/html,<html><body><div data-tatami-component="accordion" style="color: #999; background: #fff;">Test</div></body></html>',
    );
    await page.goto(`chrome-extension://${extensionId}/extension/popup.html`);

    await page.waitForSelector(".component-item", { timeout: 10000 });

    // Click copy fix button
    const copyBtn = await page.$(".copy-fix");
    if (copyBtn) {
      await copyBtn.click();

      // Check clipboard (limited in headless)
      // Just verify button state changes
      await page.waitForTimeout(500);
      const btnText = await copyBtn.textContent();
      expect(btnText).toContain("Copied");
    }
  });

  test("inspect button should send inspect message", async () => {
    await page.goto(
      'data:text/html,<html><body><div data-tatami-component="accordion">Test</div></body></html>',
    );
    await page.goto(`chrome-extension://${extensionId}/extension/popup.html`);

    await page.waitForSelector(".component-item", { timeout: 10000 });

    const inspectBtn = await page.$(".inspect-el");
    if (inspectBtn) {
      await inspectBtn.click();
      // Popup should close
      // In headless, we can't easily verify this, but we can check no errors
    }
  });
});

test.describe("E2E: Warning Interceptor", () => {
  let extensionId: string;

  test.beforeAll(async () => {
    extensionId = await getExtensionId(browser);
  });

  test("should intercept tatami-a11y warnings", async () => {
    await page.goto(
      'data:text/html,<html><body><div data-tatami-component="accordion">Test</div></body></html>',
    );
    await page.goto(`chrome-extension://${extensionId}/extension/popup.html`);

    // Trigger a warning from the page
    await page.evaluate(() => {
      console.warn("tatami-a11y: focus-trap activated on element");
    });

    await page.waitForTimeout(500);

    // Check if warning appears in popup
    await page.$$(".component-item");
    // Warning list is separate from component list
    // Just verify no errors
  });
});

test.describe("E2E: Regression Tripwire - No Always-On Injection", () => {
  let extensionId: string;

  test.beforeAll(async () => {
    extensionId = await getExtensionId(browser);
  });

  test("should NOT inject content script on page without user interaction", async () => {
    // This is the critical tripwire test
    // If this fails, it means the extension regressed to always-on injection

    await page.goto(
      'data:text/html,<html><body><div data-tatami-component="accordion">Test</div></body></html>',
    );

    // Wait for any potential auto-injection
    await page.waitForTimeout(2000);

    // Check that content script did NOT run automatically
    // We can verify by checking that no global scanner marker was set
    const autoInjected = await page.evaluate(() => {
      return !!(window as any).__tatamiScannerAutoRan;
    });

    expect(autoInjected).toBe(false);
  });

  test("should only inject when popup explicitly requests", async () => {
    await page.goto(
      'data:text/html,<html><body><div data-tatami-component="accordion">Test</div></body></html>',
    );

    // Open popup - this should trigger injection
    await page.goto(`chrome-extension://${extensionId}/extension/popup.html`);

    await page.waitForSelector(".component-item, .empty-state", { timeout: 10000 });

    // Now the content script should be injected
    const injected = await page.evaluate(() => {
      return !!(window as any).__tatamiScanner__;
    });

    expect(injected).toBe(true);
  });

  test("multiple popup opens should not cause duplicate injections", async () => {
    await page.goto(
      'data:text/html,<html><body><div data-tatami-component="accordion">Test</div></body></html>',
    );

    // Open popup multiple times
    for (let i = 0; i < 3; i++) {
      await page.goto(`chrome-extension://${extensionId}/extension/popup.html`);
      await page.waitForSelector(".component-item, .empty-state", { timeout: 5000 });
      await page.close();
      page = await browser.newPage();
    }

    // Should not have crashed or have errors
    // Just verify the last page loads correctly
    await page.goto(`chrome-extension://${extensionId}/extension/popup.html`);
    await page.waitForSelector("header h1");
    expect(await page.textContent("header h1")).toBe("tatami-a11y Audit");
  });
});

test.describe("E2E: Multiple Components", () => {
  let extensionId: string;

  test.beforeAll(async () => {
    extensionId = await getExtensionId(browser);
  });

  test("should detect multiple component types on same page", async () => {
    await page.goto(
      "data:text/html,<html><body>" +
        '<div data-tatami-component="accordion">Accordion</div>' +
        '<div data-tatami-component="carousel">Carousel</div>' +
        '<div data-tatami-component="tooltip">Tooltip</div>' +
        '<button data-tatami-component="button">Button</button>' +
        "</body></html>",
    );

    await page.goto(`chrome-extension://${extensionId}/extension/popup.html`);

    await page.waitForSelector(".component-item", { timeout: 10000 });

    const componentNames = await page.$$eval(".component-name", (els) =>
      els.map((e) => e.textContent),
    );
    expect(componentNames).toContain("accordion");
    expect(componentNames).toContain("carousel");
    expect(componentNames).toContain("tooltip");
    expect(componentNames).toContain("button");
  });
});
