// Runs in the page's own JavaScript world: `console` is a separate object in
// the extension's isolated world, so page warnings are not visible from there.
import { getBufferedWarnings, stopWarningInterception } from "./warning-interceptor";

declare global {
  interface Window {
    __tatamiA11yWarnings__?: typeof getBufferedWarnings;
  }
}

// This file is injected on every scan. Importing the interceptor starts it, so
// later copies unwrap themselves and leave the first one capturing.
if (window.__tatamiA11yWarnings__) stopWarningInterception();
else window.__tatamiA11yWarnings__ = getBufferedWarnings;
