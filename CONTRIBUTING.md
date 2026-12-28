# Contributing

Thank you for your interest in contributing to the tatami-a11y Chrome Extension!

## Development Setup

This repo uses `pnpm`.

```bash
pnpm install
```

If you do not already have pnpm installed, install it globally first:

```bash
npm install -g pnpm
```

## Commands

### Build

The build process compiles TypeScript and bundles the extension entry points.

```bash
pnpm build
```

This outputs the extension files into `dist/`. The built `popup.html` is emitted at `dist/extension/popup.html` to match the manifest configuration.

### Testing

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

Auto-fix linting issues:

```bash
pnpm lint:fix
```

Format code:

```bash
pnpm format
```

### Preview

Because this is a Chrome extension, previewing inside the browser is handled by loading the unpacked extension from `dist/extension/`.

1. Run the build:
   ```bash
   pnpm build
   ```
2. Open Chrome and go to `chrome://extensions`.
3. Enable Developer mode.
4. Click `Load unpacked` and select the `dist/extension/` folder.

## Fixing Bugs

1. Install dependencies with `pnpm install`.
2. Make your code change in `extension/` or root config.
3. Run tests: `pnpm test` and `pnpm typecheck`.
4. Build to verify: `pnpm build`.
5. Load the unpacked extension from `dist/extension/` for manual testing.

## Adding Features

- Keep permission scope minimal (prefer `activeTab` over broader permissions).
- Use on-demand script injection rather than always-on content scripts.
- If adding web-accessible resources, update `extension/manifest.json`.
- Add tests for new functionality (unit/integration and E2E where applicable).
- Ensure all user-derived content is sanitized with `escapeHtml` before rendering.

## Code Style

- Follow existing TypeScript / ESM style.
- Keep exported API names stable if used by tests or service worker.
- Use `escapeHtml` for any user-page-derived content rendered into extension UI.

## Security Considerations

- All user-page-derived strings (selectors, attribute values, text content) are sanitized via `escapeHtml` before rendering in popup.ts, audit-panel.ts, and quick-links.ts
- Axe-core failures are caught and return empty arrays rather than throwing
- Permission model is minimal: `activeTab` + `scripting` only
- No data is sent to external servers; all processing is local
- Content Security Policy is defined in manifest.json

## Permission Model Constraint

This extension is designed with a minimal permission model:

- Uses `activeTab` + `scripting` permissions only
- On-demand injection via popup trigger (no always-on content scripts)
- No host permissions (user must explicitly open popup to scan)

When adding features, do not add broader permissions unless absolutely necessary. The extension should only access the current tab when the user explicitly clicks the extension icon.

## Sanitization Rule

Any content derived from user pages (selectors, attribute values, text content, etc.) must be sanitized with the `escapeHtml` function before being rendered into the extension UI. This prevents XSS attacks from malicious pages.

## Key Project Files

- `package.json` — npm scripts and dependency declarations
- `config/tsconfig.json` — TypeScript compilation settings
- `config/vite.config.ts` — bundling and output configuration
- `extension/manifest.json` — Chrome extension manifest (Manifest V3)
- `extension/background.ts` — service worker message handler and injection logic
- `extension/popup.ts` — popup UI and runtime behavior
- `extension/scanner.ts` — page scanner and Axe integration
- `extension/audit-panel.ts` — audit panel UI logic
- `extension/snippet-generator.ts` — fix snippet generation
- `extension/warning-interceptor.ts` — console warning capture
- `extension/quick-links.ts` — quick-links feature and styles

## Directory Structure

```text
.
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── config/
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── vitest.config.ts
│   ├── playwright.config.ts
│   └── typedoc.json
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
├── CONTRIBUTING.md
└── dist/ (build output, git-ignored)
```

## Notes for Maintainers

- `dist/` is deliberately git-ignored and should never be committed.
- The extension uses Manifest V3 with a service worker background script.
- E2E tests use Playwright's Chromium; they may be flaky due to extension ID detection timing in headless mode.
- The extension is tested against Chrome specifically; other Chromium browsers are untested.
