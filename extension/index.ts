/**
 * Public API entry point for the tatami-a11y Chrome extension.
 *
 * Re-exports the reusable modules of the extension so consumers (and the
 * TypeDoc-generated API docs) get a single, stable surface. UI entry scripts
 * (`popup.ts`, `panel.ts`, `content.ts`) are intentionally excluded: they are
 * browser entry points with load-time DOM side effects rather than importable
 * library modules.
 *
 * @packageDocumentation
 */
export * from "./audit-panel";
export * from "./background";
export * from "./quick-links";
export * from "./scanner";
export { generateFixSnippet, getAllFixTemplates } from "./snippet-generator";
export type { FixSnippet, Violation as SnippetViolation } from "./snippet-generator";
export * from "./warning-interceptor";
