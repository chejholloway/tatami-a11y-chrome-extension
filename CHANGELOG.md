# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versioning follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.2] - 2026-12-28

### Fixed

- The manifest no longer names `audit-panel.css`, a file the build does not include. Microsoft Edge Add-ons rejected the package because of it.
- Extension files are no longer readable by websites. Nothing needed that access.

## [1.0.1] - 2026-12-28

### Fixed

- The popup can scan pages again: it now tells the background worker which tab to use, where every scan previously ended in "Scan failed".
- The content script is bundled into one file. Chrome rejected the previous build because injected scripts cannot use `import`.
- Components are checked one at a time. axe refuses overlapping runs, so all but the first were reported as having 0 violations.
- A check that fails is shown as "check failed" instead of 0 violations.
- The DevTools panel scans through `chrome.devtools.inspectedWindow`, since opening DevTools does not grant `activeTab`. A second scan no longer crashes the panel.
- Console warnings from the page are captured and listed, and Inspect in the popup outlines the element on the page.
- Selectors are unique and escaped, so Inspect finds the right element.
- The DevTools panel icon and the Privacy link.
- The privacy policy links to this repository and says how long captured warnings are kept.

### Removed

- The custom font in the DevTools panel. Its files were damaged, so the panel already used the system monospace font.

### Changed

- Detection works with `tatami-a11y` 1.2.2 and newer, which set `data-tatami-component`. The extension itself now uses 2.0.1.
- E2E tests scan real components from the published `tatami-a11y` package instead of only checking the popup title.
- Rewrote `README.md` to state the current state honestly, including the prominent `data-tatami-component` warning near the top; all 8 translations updated to match.
- Replaced the broken, non-failing ESLint step in CI with the project's real lint command (`pnpm lint`, oxlint) and added `.oxlintrc.json` so the gate genuinely fails on violations.
- Added `web_accessible_resources` coverage to `scripts/validate-manifest.cjs` and wired the manifest-validation CI job to the shared script.
- Committed the WCAG 2.2 AA audit report (`WCAG-2.2-AA-AUDIT-REPORT.md`) instead of leaving it gitignored.

## [1.0.0] - 2026-08-03

### Added

- Chrome extension (Manifest V3) with on-demand injection using only `activeTab` + `scripting` permissions — no always-on content scripts, no host permissions.
- Page scanner with axe-core integration (WCAG 2.1 AA/AAA + best-practice rules).
- DevTools audit panel (primary interface) and popup (secondary, quick one-off scans).
- Snippet generator with fix templates for 10+ common violation types.
- Console-warning interceptor for tatami-a11y-specific warnings (buffered to 100 items).
- Quick-links dashboard to docs, Storybook, demos, GitHub, and npm.
- DevTools panel styled with JetBrains Mono Nerd Font.
- `data-tatami-component`-based component detection (pending the unreleased core library change; see `README.md` warning).
- 145 unit/integration tests and 14 Playwright E2E tests.
- CI pipeline: lint, typecheck, unit tests, E2E tests, manifest validation, dependency check.
- Multilingual README and USAGE guides (Arabic, Brazilian Portuguese, Simplified Chinese, German, Spanish, French, Japanese, Korean).

### Changed

- Extension's own UI brought into WCAG 2.2 AA compliance: focus management (tatami-a11y focus trap), live-region announcements, reduced-motion support, target-size minimums, visible focus indicators, and ARIA/semantic landmark fixes. See `WCAG-2.2-AA-AUDIT-REPORT.md`.

### Fixed

- CI stability: Node.js v22 alignment with pnpm 11, headless Playwright runs, playwright webServer reuse, manifest icon declarations, and duplicate `icons` key removal.

### Security

- All user-page-derived strings are sanitized via `escapeHtml` before rendering.
- Minimal permission model; axe-core failures are caught, not thrown.
- CSP defined for extension pages in `manifest.json`.

## Known limitations (as of 1.0.0)

- Requires an unreleased `tatami-a11y` core update (`data-tatami-component`) to actually detect components on real pages.
- Tested against Chrome specifically; other Chromium browsers (Edge, Brave) haven't been tried.
- Warning buffer limits (50 in the popup, 100 in the interceptor) are hardcoded, not configurable.
- No coverage threshold enforced in CI.
