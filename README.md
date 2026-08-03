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

A Chrome extension that provides accessibility auditing for `tatami-a11y` components. It scans the active tab for tatami-a11y components, runs automated Axe accessibility checks, and displays findings with actionable fix snippets in a popup interface.

## What it does

This extension wraps the `tatami-a11y` component library as a browser extension. When you click the extension icon on a page that uses tatami-a11y components, it:

- Discovers tatami-a11y components by their `data-tatami-component` attribute
- Runs Axe accessibility checks against each component using WCAG 2.1 AA/AAA and best-practice rules
- Displays violations with impact levels (critical, serious, moderate, minor) and WCAG guidance
- Generates copyable code snippets for fixing common accessibility issues
- Captures tatami-specific console warnings in a dedicated panel
- Provides quick links to documentation, Storybook, and demo sites

## Current state

**Fully implemented features:**

- Page scanner with Axe-core integration (WCAG 2.1 AA/AAA + best practices)
- Audit panel UI with escapeHtml sanitization, focus management, and reduced motion support
- Snippet generator with fix templates for 10+ common violation types
- Console warning interceptor for tatami-specific warnings (buffered to 100 items)
- Quick-links dashboard with links to docs, Storybook, demos, GitHub, and npm

**Test coverage:**

- 145 unit/integration tests (143 passing, 2 failing in popup warning handling)
- 14 E2E tests using Playwright (12 passing, 2 flaky due to extension ID detection)
- TypeScript compilation: clean (no errors)
- Build system: Vite + TypeScript, outputs to `dist/`

**Permission model:**

- Uses `activeTab` + `scripting` permissions only
- On-demand injection via popup trigger (no always-on content scripts)
- No host permissions (user must explicitly open popup to scan)

**Known limitations:**

- E2E tests have intermittent failures in extension ID detection
- No Content Security Policy defined in manifest
- No privacy policy document (required for Chrome Web Store)
- Untested on non-Chrome Chromium browsers (Edge, Brave, etc.)
- Warning limit hardcoded to 50 in popup, 100 in interceptor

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
- `extension/scanner.ts` — page scanner and Axe integration
- `extension/audit-panel.ts` — audit panel UI logic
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
│   ├── popup.html
│   ├── popup.ts
│   ├── scanner.ts
│   ├── audit-panel.ts
│   ├── audit-panel.css
│   ├── snippet-generator.ts
│   ├── warning-interceptor.ts
│   ├── quick-links.ts
│   ├── test/
│   │   ├── setup.ts
│   │   ├── *.test.ts (unit/integration tests)
│   │   └── e2e/ (Playwright tests)
│   └── public/
│       └── icons/ (16, 32, 48, 128 px)
├── README.md (and 8 translations)
└── dist/ (build output, git-ignored)
```

## Contributing

### Fixing bugs

1. Install dependencies with `pnpm install`.
2. Make your code change in `extension/` or root config.
3. Run tests: `pnpm test` and `pnpm typecheck`.
4. Build to verify: `pnpm build`.
5. Load the unpacked extension from `dist/` for manual testing.

### Adding features

- Keep permission scope minimal (prefer `activeTab` over broader permissions).
- Use on-demand script injection rather than always-on content scripts.
- If adding web-accessible resources, update `extension/manifest.json`.
- Add tests for new functionality (unit/integration and E2E where applicable).
- Ensure all user-derived content is sanitized with `escapeHtml` before rendering.

### Code style

- Follow existing TypeScript / ESM style.
- Keep exported API names stable if used by tests or service worker.
- Use `escapeHtml` for any user-page-derived content rendered into extension UI.

## Security considerations

- All user-page-derived strings (selectors, attribute values, text content) are sanitized via `escapeHtml` before rendering in popup.ts, audit-panel.ts, and quick-links.ts
- Axe-core failures are caught and return empty arrays rather than throwing
- Permission model is minimal: `activeTab` + `scripting` only
- No data is sent to external servers; all processing is local
- **Missing:** Content Security Policy in manifest.json should be added before store submission

## Notes for maintainers

- `dist/` is deliberately git-ignored and should never be committed.
- The extension uses Manifest V3 with a service worker background script.
- E2E tests use Playwright's Chromium; they may be flaky due to extension ID detection timing.
- The extension is tested against Chrome specifically; other Chromium browsers are untested.

## Known issues

- 2 unit tests in popup.test.ts fail due to warning handling edge cases (expected array length mismatches)
- 2 E2E tests fail intermittently due to extension ID detection issues in Playwright
- No privacy policy document (required for Chrome Web Store submission)
- No Content Security Policy defined in manifest.json
- Hardcoded limits (50 warnings in popup, 100 in interceptor) should be configurable
- No CONTRIBUTING.md or issue/PR templates
- No coverage threshold enforced in CI
- No versioning/changelog process defined
- Uninstall/update handling not considered
- Cross-browser compatibility (Edge, Brave, etc.) untested

## Production-readiness checklist

**Blockers (must fix before store submission):**

- Add privacy policy document
- Add Content Security Policy to manifest.json
- Fix 2 failing unit tests in popup.test.ts (warning handling)
- Fix E2E test flakiness (extension ID detection)
- Add CONTRIBUTING.md or contributing section
- Add issue/PR templates

**Nice-to-haves (improve quality but not blocking):**

- Make warning limits configurable
- Add coverage threshold enforcement in CI
- Define versioning/changelog process
- Test on Edge/Brave/other Chromium browsers
- Add uninstall/update handling
- Add lint script to package.json (already exists but not documented)
- Improve popup UX for accessibility audit results
- Add more comprehensive E2E coverage

---

This extension is actively maintained. Contributions are welcome, especially for the production-readiness blockers listed above.
