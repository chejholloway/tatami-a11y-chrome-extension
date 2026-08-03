export interface InterceptedWarning {
  message: string;
  source: string;
  timestamp: number;
  stack?: string;
}

type WarningCallback = (warning: InterceptedWarning) => void;

let originalWarn: typeof console.warn;
let callbacks: WarningCallback[] = [];
let isIntercepting = false;
let warningBuffer: InterceptedWarning[] = [];
const MAX_BUFFER = 100;

function isTatamiWarning(message: string): boolean {
  const tatamiPatterns = [
    'tatami',
    'aria-',
    'focus-trap',
    'focus-stack',
    'roving-tabindex',
    'reduced-motion',
    'live-region',
    'announcer',
    'data-tatami-component',
  ];
  return tatamiPatterns.some(p => message.toLowerCase().includes(p.toLowerCase()));
}

function createWarningInterceptor() {
  if (isIntercepting) return;

  originalWarn = console.warn.bind(console);
  console.warn = (...args: unknown[]) => {
    const message = args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ');
    const stack = new Error().stack;

    if (isTatamiWarning(message)) {
      const warning: InterceptedWarning = {
        message,
        source: getCallerSource(stack),
        timestamp: Date.now(),
        stack,
      };

      warningBuffer.unshift(warning);
      if (warningBuffer.length > MAX_BUFFER) warningBuffer.pop();

      callbacks.forEach(cb => cb(warning));
    }

    originalWarn.apply(console, args);
  };

  isIntercepting = true;
}

function getCallerSource(stack?: string): string {
  if (!stack) return 'unknown';
  const lines = stack.split('\n');
  for (const line of lines.slice(2)) {
    const match = line.match(/at\s+(.+?)\s+\(?(https?:\/\/[^:]+:\d+:\d+|[^:]+:\d+:\d+)\)?/);
    if (match && !match[1].includes('console.warn') && !match[1].includes('warning-interceptor')) {
      return match[1].trim();
    }
  }
  return 'unknown';
}

export function startWarningInterception(): void {
  createWarningInterceptor();
}

export function stopWarningInterception(): void {
  if (isIntercepting && originalWarn) {
    console.warn = originalWarn;
    isIntercepting = false;
  }
}

export function onWarning(callback: WarningCallback): () => void {
  callbacks.push(callback);
  return () => {
    callbacks = callbacks.filter(cb => cb !== callback);
  };
}

export function getBufferedWarnings(): InterceptedWarning[] {
  return [...warningBuffer];
}

export function clearWarningBuffer(): void {
  warningBuffer = [];
}

if (typeof window !== 'undefined') {
  startWarningInterception();

  window.addEventListener('beforeunload', () => {
    stopWarningInterception();
  });
}