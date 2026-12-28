import {
  test,
  expect,
  chromium,
  type BrowserContext,
  type Page,
  type Worker,
} from "@playwright/test";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const BUILT_EXTENSION = path.join(ROOT, "dist/extension");
const LIBRARY = path.join(ROOT, "node_modules/tatami-a11y/dist");

// Real components from the installed tatami-a11y release: nothing here sets
// data-tatami-component by hand.
const COMPONENTS_PAGE = `<!doctype html>
<html lang="en">
  <head><title>loading</title></head>
  <body>
    <main>
      <h1>Components</h1>
      <div id="tabs"><button role="tab" aria-controls="p1">One</button><button role="tab" aria-controls="p2">Two</button></div>
      <div id="p1" role="tabpanel">First</div>
      <div id="p2" role="tabpanel">Second</div>
      <button id="disclosure-trigger">More</button>
      <div id="disclosure"><img src="data:,"></div>
      <div id="accordion">
        <h2><button aria-controls="a1">Section</button></h2>
        <div id="a1">Text</div>
        <img src="data:,">
      </div>
    </main>
    <script type="module">
      import { Accordion, Disclosure, Tabs, Toast } from "/index.mjs";
      const get = (id) => document.getElementById(id);
      window.axe = "the page's own axe";
      new Tabs({ tabList: get("tabs") });
      new Disclosure({ trigger: get("disclosure-trigger"), content: get("disclosure") });
      get("disclosure-trigger").click();
      new Accordion({ container: get("accordion") });
      Toast.configure();
      Toast.show("Saved", { duration: 0 });
      document.title = "ready";
    </script>
  </body>
</html>`;

const EMPTY_PAGE = `<!doctype html><html lang="en"><head><title>ready</title></head><body><main><h1>None</h1></main></body></html>`;

let extensionPath: string;
let server: Server;
let origin: string;
let context: BrowserContext;
let worker: Worker;
let extensionUrl: string;

test.beforeAll(async () => {
  // Clicking the toolbar icon grants activeTab, which automation cannot do.
  // This temporary copy gets localhost access instead; the real manifest is untouched.
  extensionPath = mkdtempSync(path.join(tmpdir(), "tatami-extension-"));
  cpSync(BUILT_EXTENSION, extensionPath, { recursive: true });
  const manifestPath = path.join(extensionPath, "manifest.json");
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  writeFileSync(
    manifestPath,
    JSON.stringify({ ...manifest, host_permissions: ["http://localhost/*"] }),
  );

  server = createServer((request, response) => {
    const file = path.basename(request.url ?? "");
    if (file.endsWith(".mjs")) {
      response.setHeader("content-type", "text/javascript");
      response.end(readFileSync(path.join(LIBRARY, file)));
    } else {
      response.setHeader("content-type", "text/html");
      response.end(file === "empty" ? EMPTY_PAGE : COMPONENTS_PAGE);
    }
  });
  await new Promise<void>((resolve) => server.listen(0, resolve));
  origin = `http://localhost:${(server.address() as AddressInfo).port}`;

  context = await chromium.launchPersistentContext("", {
    headless: true,
    channel: "chromium",
    args: [
      `--disable-extensions-except=${extensionPath}`,
      `--load-extension=${extensionPath}`,
      "--no-sandbox",
    ],
  });
  worker = context.serviceWorkers()[0] ?? (await context.waitForEvent("serviceworker"));
  extensionUrl = worker.url().replace(/background\.js$/, "");
});

test.afterAll(async () => {
  await context?.close();
  server?.close();
  if (extensionPath) rmSync(extensionPath, { recursive: true, force: true });
});

test.afterEach(async () => {
  const [first, ...others] = context.pages();
  for (const page of others) await page.close();
  await first?.goto("about:blank");
});

async function openPage(pathname = "/"): Promise<Page> {
  const page = await context.newPage();
  await page.goto(origin + pathname);
  await expect(page).toHaveTitle("ready");
  return page;
}

/** Loads the popup in a background tab, so `page` stays the active one it scans. */
async function openPopup(page: Page): Promise<Page> {
  const popup = await context.newPage();
  await page.bringToFront();
  await popup.goto(`${extensionUrl}popup.html`);
  return popup;
}

const violationsOf = (ui: Page, component: string) =>
  ui.locator(".component-item", {
    has: ui.locator(".component-name", { hasText: new RegExp(`^${component}$`) }),
  });

test("popup finds and checks the components of the published library", async () => {
  const page = await openPage();
  const popup = await openPopup(page);

  await expect(popup.locator("#status")).toHaveText("Found 4 component(s)");
  await expect(popup.locator(".component-name")).toHaveText([
    "tabs",
    "disclosure",
    "accordion",
    "toast",
  ]);
  // Both, not just the first: axe rejects overlapping runs.
  await expect(violationsOf(popup, "disclosure").locator(".violation-help")).toContainText([
    "alternative text",
  ]);
  await expect(violationsOf(popup, "accordion").locator(".violation-help")).toContainText([
    "alternative text",
  ]);
  await expect(violationsOf(popup, "tabs").locator(".violation-count")).toHaveText("0 violations");
  await expect(popup.getByText("check failed")).toHaveCount(0);
});

test("popup reports a page without components", async () => {
  const popup = await openPopup(await openPage("/empty"));

  await expect(popup.locator("#status")).toHaveText("Found 0 component(s)");
  await expect(popup.locator("#emptyState")).toBeVisible();
});

test("scanning again gives the same results", async () => {
  const page = await openPage();
  for (let run = 0; run < 3; run++) {
    const popup = await openPopup(page);
    await expect(popup.locator("#status")).toHaveText("Found 4 component(s)");
    await expect(popup.locator(".component-item")).toHaveCount(4);
    await popup.close();
  }
});

test("popup lists each tatami-a11y warning logged after the first scan once", async () => {
  const page = await openPage();
  for (let run = 0; run < 2; run++) {
    const popup = await openPopup(page);
    await expect(popup.locator("#status")).toHaveText(/^Found/);
    await expect(popup.locator("#warningList")).toContainText("No warnings intercepted");
    await popup.close();
  }
  await page.evaluate(() => {
    console.warn("[tatami] unknown method");
    console.warn("unrelated");
  });

  const popup = await openPopup(page);
  await expect(popup.locator("#warningList .violation-desc")).toHaveText([
    "[tatami] unknown method",
  ]);
});

test("Inspect outlines the element on the page", async () => {
  const page = await openPage();
  const popup = await openPopup(page);
  const closed = popup.waitForEvent("close");
  await violationsOf(popup, "accordion").locator(".inspect-el").first().click();
  await closed;

  await expect
    .poll(() => page.evaluate(() => document.getElementById("accordion")?.getAnimations().length))
    .toBe(1);
});

test("nothing is injected until the popup is opened", async () => {
  await openPage();
  const response = await worker.evaluate(async () => {
    const [tab] = await chrome.tabs.query({ url: "http://localhost/*" });
    return chrome.tabs.sendMessage(tab.id!, { type: "GET_SCAN_RESULTS" }).catch(String);
  });

  expect(response).toContain("Receiving end does not exist");
});

test("DevTools panel scans the inspected page", async () => {
  const page = await openPage();
  const panel = await context.newPage();
  // Playwright cannot open DevTools, so only its eval API is stood in for. It
  // runs the expression in the page's main world, as the real one does.
  await panel.exposeFunction("evalInPage", (expression: string) => page.evaluate(expression));
  await panel.addInitScript(() => {
    const evalInPage = (window as any).evalInPage;
    (chrome as any).devtools = {
      inspectedWindow: {
        eval: (expression: string, callback: (result: unknown, error?: unknown) => void) =>
          evalInPage(expression).then(callback, (error: Error) =>
            callback(undefined, { value: error.message }),
          ),
      },
    };
  });
  await panel.goto(`${extensionUrl}panel.html`);
  await panel.locator("#scanBtn").click();

  await expect(panel.locator("#status")).toHaveText("Found 4 component(s)");
  await expect(violationsOf(panel, "accordion").locator(".violation-help")).toContainText([
    "alternative text",
  ]);
  expect(await page.evaluate(() => (window as any).axe)).toBe("the page's own axe");

  await page.evaluate(() => console.warn("[tatami] from the page"));
  await panel.locator("#scanBtn").click();
  await expect(panel.locator("#warningList .violation-desc")).toHaveText([
    "[tatami] from the page",
  ]);
});

test("popup links to the project sites", async () => {
  const popup = await openPopup(await openPage("/empty"));
  const hrefs = await popup
    .locator("footer a")
    .evaluateAll((links) => links.map((link) => (link as HTMLAnchorElement).href));

  expect(hrefs).toEqual([
    "https://tatami-a11y-storybook.surge.sh/",
    "https://tatami-a11y-docs.surge.sh/",
    "https://tatami-a11y-demo.surge.sh/",
    "https://tatami-a11y-astro.surge.sh/",
    "https://github.com/chejholloway/tatami-a11y-chrome-extension/blob/main/PRIVACY.md",
  ]);
});
