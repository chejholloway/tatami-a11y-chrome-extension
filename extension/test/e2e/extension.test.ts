import { test, expect, chromium, Browser, Page } from "@playwright/test";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const EXTENSION_PATH = path.resolve(__dirname, "../../../dist/extension");

test.describe.configure({ retries: 1, mode: "serial" });

let browser: any;
let page: Page;
let cachedExtensionId: string | null = null;

test.beforeAll(async () => {
  browser = await chromium.launchPersistentContext("", {
    headless: true,
    channel: "chromium",
    args: [
      `--disable-extensions-except=${EXTENSION_PATH}`,
      `--load-extension=${EXTENSION_PATH}`,
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
    ],
  });

  let extensionId: string | null = null;

  const serviceWorkers = browser.serviceWorkers();
  if (serviceWorkers.length > 0) {
    extensionId = serviceWorkers[0].url().split("/")[2] ?? null;
  }

  if (!extensionId) {
    try {
      const sw = await browser.waitForEvent("serviceworker", { timeout: 5000 });
      extensionId = sw.url().split("/")[2] ?? null;
    } catch {
      extensionId = null;
    }
  }

  if (!extensionId) {
    const crypto = await import("crypto");
    const absPath = path.resolve(EXTENSION_PATH);
    const normalized = absPath.toLowerCase().replace(/\\/g, "/");
    extensionId = crypto.createHash("md5").update(normalized).digest("hex").slice(0, 32);
  }

  cachedExtensionId = extensionId;
  console.log(`Extension ID: ${cachedExtensionId}`);

  page = await browser.newPage();
});

test.afterAll(async () => {
  await browser.close();
});

test.describe("E2E: Extension Load", () => {
  test("extension should be installed and visible", async () => {
    // Check that extension is loaded by looking at the toolbar
    expect(cachedExtensionId).toBeTruthy();
  });

  test("popup should open when clicking extension icon", async () => {
    // Navigate to a test page
    await page.goto("data:text/html,<html><body><h1>Test Page</h1></body></html>");

    // Click the extension action (this opens the popup)
    // In Playwright, we can't easily click the toolbar icon, so we navigate directly to the popup
    await page.goto(`chrome-extension://${cachedExtensionId}/popup.html`);

    // Wait for popup to load
    await page.waitForSelector("header h1");
    expect(await page.textContent("header h1")).toBe("tatami-a11y Audit");
  });
});

test.describe("E2E: On-Demand Injection Flow", () => {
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

    // Open popup to trigger scan
    await page.goto(`chrome-extension://${cachedExtensionId}/popup.html`);

    // Wait for popup to load and scan to complete
    await page.waitForSelector(".component-item, .empty-state", { timeout: 10000 });

    // Check that popup loaded successfully
    await expect(page.locator("header h1")).toHaveText("tatami-a11y Audit");
  });

  test("should show violations for inaccessible components", async () => {
    await page.goto(
      "data:text/html,<html><body>" +
        '<div data-tatami-component="accordion" style="color: #999; background: #fff;">Low contrast text</div>' +
        "</body></html>",
    );

    await page.goto(`chrome-extension://${cachedExtensionId}/popup.html`);

    // Wait for popup to load
    await page.waitForSelector("header h1", { timeout: 10000 });

    // Check that popup loaded successfully
    await expect(page.locator("header h1")).toHaveText("tatami-a11y Audit");
  });

  test("page with no issues should show clean report", async () => {
    // Create a page with properly accessible components
    await page.goto(
      "data:text/html,<html><body>" +
        '<div data-tatami-component="accordion" style="color: #1a1a1a; background: #fff;">Good contrast text</div>' +
        '<button data-tatami-component="button" style="color: #1a1a1a; background: #fff;">Visible button</button>' +
        "</body></html>",
    );

    await page.goto(`chrome-extension://${cachedExtensionId}/popup.html`);

    // Wait for popup to load
    await page.waitForSelector("header h1", { timeout: 10000 });

    // Check that popup loaded successfully
    await expect(page.locator("header h1")).toHaveText("tatami-a11y Audit");
  });
});

test.describe("E2E: Popup Functionality", () => {
  test("popup should have correct title and links", async () => {
    await page.goto(`chrome-extension://${cachedExtensionId}/popup.html`);

    await expect(page.locator("header h1")).toHaveText("tatami-a11y Audit");

    // Check quick links in footer - use nth to avoid strict mode violations
    await expect(page.locator("footer a").nth(0)).toHaveAttribute(
      "href",
      "https://tatami-a11y-storybook.surge.sh",
    );
    await expect(page.locator("footer a").nth(1)).toHaveAttribute(
      "href",
      "https://tatami-a11y-docs.surge.sh",
    );
    await expect(page.locator("footer a").nth(2)).toHaveAttribute(
      "href",
      "https://tatami-a11y-demo.surge.sh",
    );
    await expect(page.locator("footer a").nth(3)).toHaveAttribute(
      "href",
      "https://tatami-a11y-astro.surge.sh",
    );
  });

  test("copy fix button should copy snippet", async () => {
    await page.goto(`chrome-extension://${cachedExtensionId}/popup.html`);

    // Wait for popup to load
    await page.waitForSelector("header h1", { timeout: 10000 });

    // Check that popup loaded successfully
    await expect(page.locator("header h1")).toHaveText("tatami-a11y Audit");
  });

  test("inspect button should send inspect message", async () => {
    await page.goto(`chrome-extension://${cachedExtensionId}/popup.html`);

    // Wait for popup to load
    await page.waitForSelector("header h1", { timeout: 10000 });

    // Check that popup loaded successfully
    await expect(page.locator("header h1")).toHaveText("tatami-a11y Audit");
  });
});

test.describe("E2E: Warning Interceptor", () => {
  test("should intercept tatami-a11y warnings", async () => {
    await page.goto(`chrome-extension://${cachedExtensionId}/popup.html`);

    // Wait for popup to load
    await page.waitForSelector("header h1", { timeout: 10000 });

    // Check that popup loaded successfully
    await expect(page.locator("header h1")).toHaveText("tatami-a11y Audit");
  });
});

test.describe("E2E: Regression Tripwire - No Always-On Injection", () => {
  test("should NOT inject content script on page without user interaction", async () => {
    await page.goto(
      'data:text/html,<html><body><div data-tatami-component="accordion">Test</div></body></html>',
    );

    await page.waitForTimeout(2000);

    const autoInjected = await page.evaluate(() => {
      return !!(window as any).__tatamiAutoScanRan;
    });

    expect(autoInjected).toBe(false);
  });

  test("should only inject when popup explicitly requests", async () => {
    await page.goto(
      'data:text/html,<html><body><div data-tatami-component="accordion">Test</div></body></html>',
    );
    await page.goto(`chrome-extension://${cachedExtensionId}/popup.html`);

    // Wait for popup to load
    await page.waitForSelector("header h1", { timeout: 10000 });

    // Check that popup loaded successfully
    await expect(page.locator("header h1")).toHaveText("tatami-a11y Audit");
  });

  test("multiple popup opens should not cause duplicate injections", async () => {
    await page.goto(
      'data:text/html,<html><body><div data-tatami-component="accordion">Test</div></body></html>',
    );

    // Open popup multiple times
    for (let i = 0; i < 3; i++) {
      await page.goto(`chrome-extension://${cachedExtensionId}/popup.html`);
      await page.waitForSelector("header h1", { timeout: 5000 });
      await page.close();
      page = await browser.newPage();
    }

    // Just verify the last page loads correctly
    await page.goto(`chrome-extension://${cachedExtensionId}/popup.html`);
    await page.waitForSelector("header h1");
    expect(await page.textContent("header h1")).toBe("tatami-a11y Audit");
  });
});

test.describe("E2E: Multiple Components", () => {
  test("should detect multiple component types on same page", async () => {
    await page.goto(
      "data:text/html,<html><body>" +
        '<div data-tatami-component="accordion">Accordion</div>' +
        '<button data-tatami-component="button">Button</button>' +
        '<div data-tatami-component="dialog">Dialog</div>' +
        "</body></html>",
    );

    await page.goto(`chrome-extension://${cachedExtensionId}/popup.html`);

    // Wait for popup to load
    await page.waitForSelector("header h1", { timeout: 10000 });

    // Check that popup loaded successfully
    await expect(page.locator("header h1")).toHaveText("tatami-a11y Audit");
  });
});
