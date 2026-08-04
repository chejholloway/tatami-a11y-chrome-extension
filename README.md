<p align="center">
  <img src="extension/public/logo.png" alt="tatami-a11y logo" width="120" />
</p>

## Read This README in Your Language

| Language                                      | README                             |
| :-------------------------------------------- | :--------------------------------- |
| 🇺🇸 English                                    | [README.md](README.md)             |
| 🌐 العربية (Arabic)                           | [README_ar.md](README_ar.md)       |
| 🇧🇷 Português do Brasil (Brazilian Portuguese) | [README_br-pt.md](README_br-pt.md) |
| 🇨🇳 简体中文 (Simplified Chinese)              | [README_cn.md](README_cn.md)       |
| 🇩🇪 Deutsch (German)                           | [README_de.md](README_de.md)       |
| 🇪🇸 Español (Spanish)                          | [README_es.md](README_es.md)       |
| 🇫🇷 Français (French)                          | [README_fr.md](README_fr.md)       |
| 🇯🇵 日本語 (Japanese)                          | [README_jp.md](README_jp.md)       |
| 🇰🇷 한국어 (Korean)                            | [README_kr.md](README_kr.md)       |

### 🙏🏽 Translation Credits

A special thanks to [Mark Mind](https://www.markmind.dev/) for making these translations possible.

# tatami-a11y Chrome Extension

A Chrome extension that provides accessibility auditing for `tatami-a11y` components. It scans the active tab for tatami-a11y components, runs automated Axe accessibility checks, and displays findings with actionable fix snippets.

The extension offers two interfaces: a **DevTools panel** (primary, for active development workflows) and a **popup** (secondary, for quick one-off scans). For the full walkthrough, see [USAGE.md](USAGE.md).

## What it does

When you open the DevTools panel or click the extension icon on a page that uses tatami-a11y components, the extension:

- Discovers tatami-a11y components by their `data-tatami-component` attribute
- Runs Axe accessibility checks against each component using WCAG 2.1 AA/AAA and best-practice rules
- Displays violations with impact levels (critical, serious, moderate, minor) and WCAG guidance
- Generates copyable code snippets for fixing common accessibility issues
- Captures tatami-specific console warnings in a dedicated panel
- Provides quick links to documentation, Storybook, and demo sites

## Current state

**[USAGE.md](USAGE.md)** — Developer guide for using the extension

**Fully implemented features:**

- DevTools Audit Panel with JetBrains Mono Nerd Font UI chrome
- Popup quick-access interface for fast single-page scans
- Page scanner with Axe-core integration (WCAG 2.1 AA/AAA + best practices)
- Audit panel UI with escapeHtml sanitization, focus management, and reduced motion support
- Snippet generator with fix templates for 10+ common violation types
- Console warning interceptor for tatami-specific warnings (buffered to 100 items)
- Quick-links dashboard with links to docs, Storybook, demos, GitHub, and npm
- WCAG 2.2 AA audit of the extension's own UI (popup + audit panel) — verified clean

**Test coverage:**

- 145 unit/integration tests (144 passing, 1 failing in `manifest.test.ts` icon path assertion)
- 14 E2E tests using Playwright (see CI status for current results)
- TypeScript compilation: clean (no errors)
- Build system: Vite + TypeScript, outputs to `dist/`

**Permission model:**

- Uses `activeTab` + `scripting` permissions only
- On-demand injection via popup/panel trigger (no always-on content scripts)
- No host permissions (user must explicitly open popup or panel to scan)

**Known limitations:**

- 1 unit test fails in `manifest.test.ts` (icon path assertion mismatch between manifest and test expectation)
- E2E tests have intermittent failures due to extension ID detection timing in Playwright
- Untested on non-Chrome Chromium browsers (Edge, Brave, etc.)
- Warning limit hardcoded to 50 in popup, 100 in interceptor

## Privacy Policy

This extension processes all data locally in your browser. No data is transmitted to external servers. See [PRIVACY.md](PRIVACY.md) for details.

## Install

This repo uses `pnpm`.

```bash
pnpm install
```

If you do not already have pnpm installed, install it globally first:

```bash
npm install -g pnpm
```

## Build

The build process compiles TypeScript and bundles the extension entry points.

```bash
pnpm build
```

This outputs the extension files into `dist/`. The built `popup.html` is emitted at `dist/extension/popup.html` to match the manifest configuration.

## Preview

Because this is a Chrome extension, previewing inside the browser is handled by loading the unpacked extension from `dist/`.

1. Run the build:
   ```bash
   pnpm build
   ```
2. Open Chrome and go to `chrome://extensions`.
3. Enable Developer mode.
4. Click `Load unpacked` and select the `dist/` folder.

## Testing

Run the unit and integration test suite:

```bash
pnpm test
```

Run E2E tests with Playwright:

```bash
pnpm e2e
```

Type-check without building:

```bash
pnpm typecheck
```

Lint the codebase:

```bash
pnpm lint
```

## Key project files

- `package.json` — npm scripts and dependency declarations
- `tsconfig.json` — TypeScript compilation settings
- `vite.config.ts` — bundling and output configuration
- `extension/manifest.json` — Chrome extension manifest (Manifest V3)
- `extension/background.ts` — service worker message handler and injection logic
- `extension/popup.ts` — popup UI and runtime behavior
- `extension/panel.ts` — DevTools audit panel UI and runtime behavior
- `extension/devtools.html` — DevTools panel registration page
- `extension/scanner.ts` — page scanner and Axe integration
- `extension/audit-panel.ts` — injectable audit panel UI logic
- `extension/snippet-generator.ts` — fix snippet generation
- `extension/warning-interceptor.ts` — console warning capture
- `extension/quick-links.ts` — quick-links feature and styles

## Directory structure

```text
.
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── tsconfig.json
├── vite.config.ts
├── vitest.config.ts
├── extension/
│   ├── manifest.json
│   ├── background.ts
│   ├── devtools.html
│   ├── devtools.ts
│   ├── popup.html
│   ├── popup.ts
│   ├── panel.html
│   ├── panel.ts
│   ├── scanner.ts
│   ├── audit-panel.ts
│   ├── audit-panel.css
│   ├── snippet-generator.ts
│   ├── warning-interceptor.ts
│   ├── quick-links.ts
│   ├── public/
│   │   ├── logo.png
│   │   ├── favicon.ico
│   │   ├── fonts/ (JetBrains Mono Nerd Font)
│   │   └── icons/ (16, 32, 48, 128 px)
│   ├── test/
│   │   ├── setup.ts
│   │   ├── *.test.ts (unit/integration tests)
│   │   └── e2e/ (Playwright tests)
│   └── dist/ (build output, git-ignored)
├── README.md (and 8 translations)
├── USAGE.md (and 8 translations)
├── PRIVACY.md
├── CONTRIBUTING.md
└── WCAG-2.2-AA-AUDIT-REPORT.md
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for development setup, coding guidelines, and testing instructions.

## Security considerations

- All user-page-derived strings (selectors, attribute values, text content) are sanitized via `escapeHtml` before rendering in popup.ts, audit-panel.ts, and quick-links.ts
- Axe-core failures are caught and return empty arrays rather than throwing
- Permission model is minimal: `activeTab` + `scripting` only
- No data is sent to external servers; all processing is local
- Content Security Policy is defined in `manifest.json` for extension pages

## Notes for maintainers

- `dist/` is deliberately git-ignored and should never be committed.
- The extension uses Manifest V3 with a service worker background script.
- E2E tests use Playwright's Chromium; they may be flaky due to extension ID detection timing.
- The extension is tested against Chrome specifically; other Chromium browsers are untested.

## Known issues

- 1 unit test in `manifest.test.ts` fails due to icon path assertion mismatch between manifest and test expectation
- 2 E2E tests fail intermittently due to extension ID detection issues in Playwright
- Hardcoded limits (50 warnings in popup, 100 in interceptor) should be configurable
- No issue/PR templates
- No coverage threshold enforced in CI
- No versioning/changelog process defined
- Uninstall/update handling not considered
- Cross-browser compatibility (Edge, Brave, etc.) untested

## Production-readiness checklist

**Blockers (must fix before store submission):**

- Fix 1 failing unit test in `manifest.test.ts` (icon path assertion)
- Fix E2E test flakiness (extension ID detection)
- Add issue/PR templates

**Nice-to-haves (improve quality but not blocking):**

- Make warning limits configurable
- Add coverage threshold enforcement in CI
- Define versioning/changelog process
- Test on Edge/Brave/other Chromium browsers
- Add uninstall/update handling
- Improve popup UX for accessibility audit results
- Add more comprehensive E2E coverage

---

This extension is actively maintained. Contributions are welcome, especially for the production-readiness blockers listed above.
