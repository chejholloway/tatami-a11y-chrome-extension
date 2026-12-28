<p align="center">
  <img src="extension/public/logo.png" alt="tatami-a11y logo" width="120" />
</p>

## Read This README in Your Language

| Language                                      | README                                                 |
| :-------------------------------------------- | :----------------------------------------------------- |
| 🇺🇸 English                                    | [README.md](./README.md)                               |
| 🌐 العربية (Arabic)                           | [README_ar.md](./docs/i18n/readmes/README_ar.md)       |
| 🇧🇷 Português do Brasil (Brazilian Portuguese) | [README_br-pt.md](./docs/i18n/readmes/README_br-pt.md) |
| 🇨🇳 简体中文 (Simplified Chinese)              | [README_cn.md](./docs/i18n/readmes/README_cn.md)       |
| 🇩🇪 Deutsch (German)                           | [README_de.md](./docs/i18n/readmes/README_de.md)       |
| 🇪🇸 Español (Spanish)                          | [README_es.md](./docs/i18n/readmes/README_es.md)       |
| 🇫🇷 Français (French)                          | [README_fr.md](./docs/i18n/readmes/README_fr.md)       |
| 🇯🇵 日本語 (Japanese)                          | [README_jp.md](./docs/i18n/readmes/README_jp.md)       |
| 🇰🇷 한국어 (Korean)                            | [README_kr.md](./docs/i18n/readmes/README_kr.md)       |

### 🙏🏽 Translation Credits

A special thanks to [Mark Mind](https://www.markmind.dev/) for making these translations possible.

# tatami-a11y Chrome Extension

A Chrome extension that audits [tatami-a11y](https://github.com/chejholloway/tatami-a11y) components for accessibility issues. It scans the active tab for `tatami-a11y` components, runs automated Axe checks, and shows findings with actionable fix snippets — through a DevTools panel or a popup, whichever fits how you work.

## Requirements

The page you audit needs `tatami-a11y` 1.2.2 or newer. The scanner finds components by their `data-tatami-component` attribute, which earlier versions don't set.

## What it does

When you open the DevTools panel or click the extension icon on a page
using `tatami-a11y` components, the extension:

- Discovers `tatami-a11y` components via `data-tatami-component`
- Runs Axe checks against each one using WCAG 2.1 AA/AAA and best-practice rules
- Shows violations with impact levels and WCAG guidance
- Generates copyable fix snippets for common violations
- Captures `tatami-a11y`-specific console warnings in a dedicated panel
- Provides quick links to docs, Storybook, and demo sites

See [USAGE.md](./USAGE.md) for the full walkthrough.

## Current state

**Interfaces:** a DevTools panel (primary) and a popup (secondary, for a quick one-off scan). Both share the same scan/audit logic.

**Implemented and tested:**

- Page scanner with Axe-core integration
- Audit panel with sanitized rendering, focus management, reduced-motion support
- Snippet generator covering 10+ common violation types
- Console-warning interceptor (buffered to 100 items)
- Quick-links dashboard
- The extension's own UI audited against WCAG 2.2 AA — see `WCAG-2.2-AA-AUDIT-REPORT.md`
- 150 unit/integration tests, 8 E2E tests, all passing; CI green on `main`

**Permission model:** `activeTab` + `scripting` only. On-demand injection via the popup or panel trigger — no always-on content scripts, no host permissions.

**Known limitations, plainly stated:**

- Console warnings are captured from the first scan onwards, so anything logged before it is not listed
- Tested against Chrome specifically; other Chromium browsers (Edge, Brave) haven't been tried
- Warning buffer limits (50 in the popup, 100 in the interceptor) are hardcoded, not configurable
- No coverage threshold enforced in CI

## Privacy

All processing happens locally in your browser. Nothing is transmitted anywhere. See [PRIVACY.md](./PRIVACY.md).

## Install

```bash
pnpm install
```

If you don't have pnpm: `npm install -g pnpm`

## Build

```bash
pnpm build
```

Outputs to `dist/`.

## Preview

1. `pnpm build`
2. Chrome → `chrome://extensions`
3. Enable Developer mode
4. Load unpacked → select `dist/extension/`

## Testing

```bash
pnpm test        # unit/integration
pnpm e2e          # Playwright E2E
pnpm typecheck
pnpm lint
```

## Key project files

- `extension/manifest.json` — MV3 manifest
- `extension/background.ts` — service worker, message handling, injection
- `extension/popup.ts` / `extension/panel.ts` — the two interfaces
- `extension/scanner.ts` — scanner + Axe integration
- `extension/audit-panel.ts` — audit UI logic
- `extension/snippet-generator.ts`, `extension/warning-interceptor.ts`, `extension/quick-links.ts`
- `CHANGELOG.md` — version history (Keep a Changelog, Semantic Versioning)

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md).

## Security

- All user-page-derived content is sanitized via `escapeHtml` before rendering
- Axe-core failures are caught, not thrown
- Minimal permission model; no external data transmission
- CSP defined for extension pages in `manifest.json`

## License

MIT. See [LICENSE](./LICENSE).

The built extension includes [axe-core](https://github.com/dequelabs/axe-core), which is licensed under MPL 2.0.

---

This extension is actively maintained. Contributions welcome.
