/**
 * A single `console.warn` call that matched the tatami-a11y heuristics while
 * interception was active. `source` is best-effort URL/position info pulled
 * from the captured stack trace.
 */
export interface InterceptedWarning {
  message: string;
  source: string;
  timestamp: number;
  stack?: string;
}

/**
 * Signature for a subscriber callback receiving captured warnings.
 */
export type WarningCallback = (warning: InterceptedWarning) => void;

let originalWarn: typeof console.warn;
let callbacks: Array<WarningCallback> = [];
let isIntercepting = false;
let warningBuffer: Array<InterceptedWarning> = [];
// Keep a bounded buffer so an aggressive app can't balloon memory while the popup is closed
const MAX_BUFFER = 100;

function isTatamiWarning(message: string): boolean {
  const patterns = [
    "tatami",
    "aria-",
    "focus-trap",
    "focus-stack",
    "roving-tabindex",
    "reduced-motion",
    "live-region",
    "announcer",
    "data-tatami-component",
  ];
  return patterns.some((pattern) => message.toLowerCase().includes(pattern.toLowerCase()));
}

function createWarningInterceptor(): void {
  if (isIntercepting) return;

  originalWarn = console.warn.bind(console);
  console.warn = (...args: Array<unknown>) => {
    const message = args
      .map((arg) => (typeof arg === "object" ? JSON.stringify(arg) : String(arg)))
      .join(" ");
    const stack = new Error().stack;

    if (isTatamiWarning(message)) {
      const warning: InterceptedWarning = {
        message,
        source: getCallerSource(stack),
        timestamp: Date.now(),
        stack,
      };

      warningBuffer = [warning, ...warningBuffer].slice(0, MAX_BUFFER);

      callbacks.forEach((callback) => callback(warning));
    }

    originalWarn.apply(console, args);
  };

  isIntercepting = true;
}

function getCallerSource(stack?: string): string {
  if (!stack) return "unknown";
  const lines = stack.split("\n");
  const match = lines.slice(2).find((line) => {
    const lineMatch = line.match(/at\s+(.+?)\s+\(?(https?:\/\/[^:]+:\d+:\d+|[^:]+:\d+:\d+)\)?/);
    return (
      lineMatch !== null &&
      !lineMatch[1].includes("console.warn") &&
      !lineMatch[1].includes("warning-interceptor")
    );
  });
  if (match) {
    const finalMatch = match.match(/at\s+(.+?)\s+\(?(https?:\/\/[^:]+:\d+:\d+|[^:]+:\d+:\d+)\)?/);
    if (finalMatch) return finalMatch[1].trim();
  }
  return "unknown";
}

/**
 * Activates the warning interceptor, replacing `console.warn` with a proxy
 * that captures tatami-a11y related warnings and notifies subscribers.
 * Re-invoking is a no-op once active.
 */
export function startWarningInterception(): void {
  createWarningInterceptor();
}

/**
 * Deactivates the warning interceptor, restoring the original `console.warn`.
 * Any captured buffer is preserved for later {@link getBufferedWarnings}.
 */
export function stopWarningInterception(): void {
  if (isIntercepting && originalWarn) {
    console.warn = originalWarn;
    isIntercepting = false;
  }
}

/**
 * Subscribes a callback invoked for every captured tatami-a11y warning.
 *
 * @param callback - Receives each intercepted warning.
 * @returns An unsubscribe function; calling it removes only this callback.
 */
export function onWarning(callback: WarningCallback): () => void {
  callbacks.push(callback);
  return () => {
    callbacks = callbacks.filter((existingCallback) => existingCallback !== callback);
  };
}

/**
 * Returns a copy of the warnings captured so far.
 *
 * @returns The buffered {@link InterceptedWarning} entries.
 */
export function getBufferedWarnings(): Array<InterceptedWarning> {
  return [...warningBuffer];
}

/**
 * Clears the captured warning buffer.
 */
export function clearWarningBuffer(): void {
  warningBuffer = [];
}

if (typeof window !== "undefined") {
  startWarningInterception();

  window.addEventListener("beforeunload", () => {
    stopWarningInterception();
  });
}
