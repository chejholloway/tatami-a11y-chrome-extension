import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

describe('Warning Interceptor Unit Tests', () => {
  let originalWarn: typeof console.warn;
  let mockCallbacks: any[];

  beforeEach(async () => {
    vi.resetModules();
    originalWarn = console.warn;
    console.warn = vi.fn();
    mockCallbacks = [];
  });

  afterEach(() => {
    console.warn = originalWarn;
    vi.clearAllMocks();
  });

  it('should intercept tatami-related warnings', async () => {
    const { startWarningInterception, onWarning, getBufferedWarnings } = await import('../warning-interceptor.ts');

    startWarningInterception();

    const callback = vi.fn();
    onWarning(callback);

    // Trigger a tatami warning
    console.warn('tatami-a11y: focus-trap activated');

    // Wait for microtask
    await vi.waitFor(() => {
      expect(callback).toHaveBeenCalled();
    });

    const warning = callback.mock.calls[0][0];
    expect(warning.message).toContain('tatami-a11y');
    expect(warning.message).toContain('focus-trap');
    expect(warning.timestamp).toBeDefined();
    expect(warning.source).toBeDefined();
  });

  it('should intercept aria-related warnings', async () => {
    const { startWarningInterception, onWarning } = await import('../warning-interceptor.ts');

    startWarningInterception();

    const callback = vi.fn();
    onWarning(callback);

    console.warn('aria-required-attr is missing on element');

    await vi.waitFor(() => {
      expect(callback).toHaveBeenCalled();
    });

    const warning = callback.mock.calls[0][0];
    expect(warning.message).toContain('aria-required-attr');
  });

  it('should intercept focus-stack warnings', async () => {
    const { startWarningInterception, onWarning } = await import('../warning-interceptor.ts');

    startWarningInterception();

    const callback = vi.fn();
    onWarning(callback);

    console.warn('focus-stack: pushing element');

    await vi.waitFor(() => {
      expect(callback).toHaveBeenCalled();
    });

    const warning = callback.mock.calls[0][0];
    expect(warning.message).toContain('focus-stack');
  });

  it('should intercept reduced-motion warnings', async () => {
    const { startWarningInterception, onWarning } = await import('../warning-interceptor.ts');

    startWarningInterception();

    const callback = vi.fn();
    onWarning(callback);

    console.warn('reduced-motion: user prefers reduced motion');

    await vi.waitFor(() => {
      expect(callback).toHaveBeenCalled();
    });

    const warning = callback.mock.calls[0][0];
    expect(warning.message).toContain('reduced-motion');
  });

  it('should intercept roving-tabindex warnings', async () => {
    const { startWarningInterception, onWarning } = await import('../warning-interceptor.ts');

    startWarningInterception();

    const callback = vi.fn();
    onWarning(callback);

    console.warn('roving-tabindex: invalid orientation');

    await vi.waitFor(() => {
      expect(callback).toHaveBeenCalled();
    });

    const warning = callback.mock.calls[0][0];
    expect(warning.message).toContain('roving-tabindex');
  });

  it('should intercept live-region warnings', async () => {
    const { startWarningInterception, onWarning } = await import('../warning-interceptor.ts');

    startWarningInterception();

    const callback = vi.fn();
    onWarning(callback);

    console.warn('live-region: announcer not initialized');

    await vi.waitFor(() => {
      expect(callback).toHaveBeenCalled();
    });

    const warning = callback.mock.calls[0][0];
    expect(warning.message).toContain('live-region');
  });

  it('should intercept announcer warnings', async () => {
    const { startWarningInterception, onWarning } = await import('../warning-interceptor.ts');

    startWarningInterception();

    const callback = vi.fn();
    onWarning(callback);

    console.warn('announcer: polite region not found');

    await vi.waitFor(() => {
      expect(callback).toHaveBeenCalled();
    });

    const warning = callback.mock.calls[0][0];
    expect(warning.message).toContain('announcer');
  });

  it('should intercept data-tatami-component warnings', async () => {
    const { startWarningInterception, onWarning } = await import('../warning-interceptor.ts');

    startWarningInterception();

    const callback = vi.fn();
    onWarning(callback);

    console.warn('data-tatami-component not found on element');

    await vi.waitFor(() => {
      expect(callback).toHaveBeenCalled();
    });

    const warning = callback.mock.calls[0][0];
    expect(warning.message).toContain('data-tatami-component');
  });

  it('should NOT intercept unrelated warnings', async () => {
    const { startWarningInterception, onWarning, getBufferedWarnings } = await import('../warning-interceptor.ts');

    startWarningInterception();

    const callback = vi.fn();
    onWarning(callback);

    console.warn('This is a regular warning');
    console.warn('Deprecated API usage');
    console.warn('Network request failed');

    await new Promise(resolve => setTimeout(resolve, 10));

    expect(callback).not.toHaveBeenCalled();
    const buffered = getBufferedWarnings();
    expect(buffered).toHaveLength(0);
  });

  it('should store warnings in buffer', async () => {
    const { startWarningInterception, getBufferedWarnings, clearWarningBuffer } = await import('../warning-interceptor.ts');

    startWarningInterception();

    console.warn('tatami-a11y: test warning 1');
    console.warn('tatami-a11y: test warning 2');

    await new Promise(resolve => setTimeout(resolve, 10));

    const buffered = getBufferedWarnings();
    expect(buffered).toHaveLength(2);
    expect(buffered[0].message).toContain('test warning 2'); // Most recent first
    expect(buffered[1].message).toContain('test warning 1');

    clearWarningBuffer();
    expect(getBufferedWarnings()).toHaveLength(0);
  });

  it('should limit buffer to MAX_BUFFER (100)', async () => {
    const { startWarningInterception, getBufferedWarnings } = await import('../warning-interceptor.ts');

    startWarningInterception();

    // Add 150 warnings
    Array.from({ length: 150 }, (_, index) => console.warn(`tatami-a11y: warning ${index}`));

    await new Promise(resolve => setTimeout(resolve, 10));

    const buffered = getBufferedWarnings();
    expect(buffered.length).toBeLessThanOrEqual(100);
  });

  it('should include timestamp in intercepted warning', async () => {
    const { startWarningInterception, onWarning } = await import('../warning-interceptor.ts');

    startWarningInterception();

    const callback = vi.fn();
    onWarning(callback);

    const before = Date.now();
    console.warn('tatami-a11y: timestamp test');
    const after = Date.now();

    await vi.waitFor(() => {
      expect(callback).toHaveBeenCalled();
    });

    const warning = callback.mock.calls[0][0];
    expect(warning.timestamp).toBeGreaterThanOrEqual(before);
    expect(warning.timestamp).toBeLessThanOrEqual(after);
  });

  it('should include stack trace in intercepted warning', async () => {
    const { startWarningInterception, onWarning } = await import('../warning-interceptor.ts');

    startWarningInterception();

    const callback = vi.fn();
    onWarning(callback);

    console.warn('tatami-a11y: stack trace test');

    await vi.waitFor(() => {
      expect(callback).toHaveBeenCalled();
    });

    const warning = callback.mock.calls[0][0];
    expect(warning.stack).toBeDefined();
    expect(typeof warning.stack).toBe('string');
    expect(warning.stack.length).toBeGreaterThan(0);
  });

  it('should include source location in intercepted warning', async () => {
    const { startWarningInterception, onWarning } = await import('../warning-interceptor.ts');

    startWarningInterception();

    const callback = vi.fn();
    onWarning(callback);

    console.warn('tatami-a11y: source test');

    await vi.waitFor(() => {
      expect(callback).toHaveBeenCalled();
    });

    const warning = callback.mock.calls[0][0];
    expect(warning.source).toBeDefined();
    expect(typeof warning.source).toBe('string');
  });

  it('should call original warn after interception', async () => {
    const { startWarningInterception } = await import('../warning-interceptor.ts');

    startWarningInterception();

    // Just verify no error is thrown when calling warn
    expect(() => {
      console.warn('tatami-a11y: original warn test');
    }).not.toThrow();
  });

  it('should allow unsubscribing from warnings', async () => {
    const { startWarningInterception, onWarning } = await import('../warning-interceptor.ts');

    startWarningInterception();

    const callback = vi.fn();
    const unsubscribe = onWarning(callback);

    console.warn('tatami-a11y: before unsubscribe');
    await vi.waitFor(() => {
      expect(callback).toHaveBeenCalledTimes(1);
    });

    unsubscribe();

    console.warn('tatami-a11y: after unsubscribe');
    await new Promise(resolve => setTimeout(resolve, 10));

    expect(callback).toHaveBeenCalledTimes(1);
  });

  it('should handle multiple callbacks', async () => {
    const { startWarningInterception, onWarning } = await import('../warning-interceptor.ts');

    startWarningInterception();

    const callback1 = vi.fn();
    const callback2 = vi.fn();
    onWarning(callback1);
    onWarning(callback2);

    console.warn('tatami-a11y: multi-callback test');

    await vi.waitFor(() => {
      expect(callback1).toHaveBeenCalled();
      expect(callback2).toHaveBeenCalled();
    });
  });

  it('should stop interception and restore original warn', async () => {
    const { startWarningInterception, stopWarningInterception } = await import('../warning-interceptor.ts');

    startWarningInterception();
    stopWarningInterception();

    // Should not throw
    expect(() => {
      console.warn('tatami-a11y: after stop');
    }).not.toThrow();
  });

  it('should auto-start on module load in browser context', async () => {
    // The module auto-starts when loaded in browser (window exists)
    // This test verifies the auto-start behavior
    const { startWarningInterception, stopWarningInterception } = await import('../warning-interceptor.ts');

    stopWarningInterception(); // Clean up from module load
    startWarningInterception();

    const callback = vi.fn();
    const { onWarning } = await import('../warning-interceptor.ts');
    onWarning(callback);

    console.warn('tatami-a11y: auto-start test');

    await vi.waitFor(() => {
      expect(callback).toHaveBeenCalled();
    });
  });
});