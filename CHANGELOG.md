# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versioning follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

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
