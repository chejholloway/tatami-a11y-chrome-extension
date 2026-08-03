<p align="center">
  <img src="extension/public/logo.png" alt="tatami-a11y logo" width="120" />
</p>

## Read This README in Your Language

| Language | README |
|:---------|:---------|
| 🇺🇸 English | [README.md](https://github.com/chejholloway/tatami-a11y/blob/main/README.md) |
| 🌐 العربية (Arabic) | [README_ar.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_ar.md) |
| 🇧🇷 Português do Brasil (Brazilian Portuguese) | [README_br-pt.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_br-pt.md) |
| 🇨🇳 简体中文 (Simplified Chinese) | [README_cn.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_cn.md) |
| 🇩🇪 Deutsch (German) | [README_de.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_de.md) |
| 🇪🇸 Español (Spanish) | [README_es.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_es.md) |
| 🇫🇷 Français (French) | [README_fr.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_fr.md) |
| 🇯🇵 日本語 (Japanese) | [README_jp.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_jp.md) |
| 🇰🇷 한국어 (Korean) | [README_kr.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_kr.md) |

### 🙏🏽 Translation Credits

A special thanks to [Mark Mind](https://www.markmind.dev/) for making these translations possible.

# tatami-a11y Chrome Extension

A lightweight Chrome extension that provides an accessibility audit panel for `tatami-a11y` components. It injects a scanner into the active tab, finds `tatami-a11y` components, runs Axe accessibility checks, and displays actionable findings in a small popup UI.

## What this project is for

This repository is the buildable extension wrapper around the `tatami-a11y` component library. It is not the library itself. Instead, it ships a Chrome extension that:

- discovers `tatami-a11y` components on the current web page
- runs automated Axe checks against those components
- shows violations, impact levels, and WCAG guidance
- generates small inline fix snippets for common accessibility issues
- captures Tatami-specific warnings from `console.warn`
- exposes a quick-links panel for docs, storybook, and demos

The goal is to help developers audit and improve accessibility for Tatami UI components through a browser extension workflow.

## Current state

- The project lives at repository root.
- Source files are in `extension/`.
- Build output is written to `dist/`.
- `dist/` is intentionally ignored in git and should not be tracked.
- The extension uses Manifest V3 and a service worker background script.
- `popup.html` is built to the root of `dist/` to match the manifest configuration.

## What it hopes to achieve

- Provide a zero-install audit experience for Tatami component pages.
- Keep permission scope minimal using `activeTab` and on-demand script injection.
- Offer a fast developer workflow for scanning page content without always-on content scripts.
- Surface both accessibility issues and Tatami-specific runtime warnings.
- Help teams improve UI components with targeted, copyable fix guidance.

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

This outputs the extension files into `dist/`. The built `popup.html` is emitted at `dist/popup.html` so the manifest can load it correctly.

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

Tests are implemented using Vitest and the extension mock helpers under `extension/test/`.

Run the test suite with:

```bash
pnpm vitest run --reporter=verbose
```

If you want a watch mode while developing, use:

```bash
pnpm vitest
```

## Key project files

- `package.json` — npm scripts and dependency declarations
- `tsconfig.json` — TypeScript compilation settings
- `vite.config.ts` — bundling and output configuration
- `extension/manifest.json` — Chrome extension manifest
- `extension/background.ts` — service worker message handler and injection logic
- `extension/popup.ts` — popup UI and runtime behavior
- `extension/scanner.ts` — page scanner and Axe integration
- `extension/audit-panel.ts` — audit panel UI logic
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
│   └── public/
│       └── icons/
├── README.md
├── README_ar.md
├── README_br-pt.md
├── README_cn.md
├── README_de.md
├── README_es.md
├── README_fr.md
├── README_jp.md
└── README_kr.md
```

## Contributing

### Fixing bugs

1. Install dependencies with `pnpm install`.
2. Make your code change in `extension/` or the root config.
3. Run the relevant tests:
   - `pnpm vitest run --reporter=verbose`
4. Build to verify output location and manifest alignment:
   - `pnpm build`
5. If you change the manifest or build inputs, confirm `dist/popup.html` exists and is referenced by `extension/manifest.json`.

### Adding features

- Keep the Chrome extension permission model minimal.
- Prefer on-demand script injection over always-on content scripts.
- If you add new web-accessible resources, update `extension/manifest.json` and confirm they are built into `dist/`.
- Avoid tracking generated files in git; only commit source and config.

### Code style

- Follow the existing TypeScript / ESM style in root and `extension/`.
- Keep exported API names stable if they are used by tests or service worker imports.
- Keep side-effect-only modules imported explicitly where required by the Vite build graph.

## Notes for maintainers

- `dist/` is deliberately ignored and should never be committed.
- The extension uses a root-level repo, not a nested git repo inside `extension/`.
- If you need to regenerate the extension for local Chrome testing, use `pnpm build` and load `dist/` as an unpacked extension.
- The manifest is configured for Manifest V3 and uses `service_worker`.

## Improvement ideas

- Add `pnpm test` or `pnpm lint` scripts to simplify common workflows.
- Add a dedicated `README` or docs for the extension build and load process.
- Add real end-to-end Chrome extension tests using Playwright or Puppeteer.
- Add coverage reporting for Vitest and keep baseline coverage thresholds.
- Improve popup UX for accessibility audit results and snippet copy feedback.

---

If you want, I can also help write a smaller `CONTRIBUTING.md` or an issue/PR template for this repo.
