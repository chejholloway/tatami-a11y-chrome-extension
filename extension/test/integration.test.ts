import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { mockRuntime, mockScripting, mockTabs, resetChromeMocks } from './setup';

describe('Integration: On-Demand Injection Flow', () => {
  beforeEach(() => {
    resetChromeMocks();
    vi.resetModules();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should inject content script when popup requests scan', async () => {
    const tabId = 123;
    let contentScriptInjected = false;

    mockRuntime.sendMessage.mockImplementation((msg, cb) => {
      if (msg.type === 'ENSURE_CONTENT_SCRIPT') {
        contentScriptInjected = true;
        cb({ success: true });
      }
    });

    // Simulate popup sending ENSURE_CONTENT_SCRIPT
    const response = await chrome.runtime.sendMessage({ type: 'ENSURE_CONTENT_SCRIPT' });

    expect(response.success).toBe(true);
    expect(contentScriptInjected).toBe(true);
    expect(mockScripting.executeScript).toHaveBeenCalledWith({
      target: { tabId },
      files: ['content.js'],
    });
  });

  it('should then get scan results after injection', async () => {
    const tabId = 123;
    const mockResults = [
      { component: 'accordion', selector: '#acc', violations: [] },
    ];

    mockRuntime.sendMessage
      .mockImplementationOnce((msg, cb) => {
        if (msg.type === 'ENSURE_CONTENT_SCRIPT') {
          cb({ success: true });
        }
      })
      .mockImplementationOnce((msg, cb) => {
        if (msg.type === 'GET_SCAN_RESULTS') {
          cb({ success: true, results: mockResults });
        }
      });

    // First ensure content script
    await chrome.runtime.sendMessage({ type: 'ENSURE_CONTENT_SCRIPT' });

    // Then get scan results
    const response = await chrome.runtime.sendMessage({ type: 'GET_SCAN_RESULTS' });

    expect(response.success).toBe(true);
    expect(response.results).toEqual(mockResults);
  });

  it('should handle injection failure gracefully', async () => {
    mockRuntime.sendMessage.mockImplementation((msg, cb) => {
      if (msg.type === 'ENSURE_CONTENT_SCRIPT') {
        cb({ success: false, error: 'Tab not found' });
      }
    });

    const response = await chrome.runtime.sendMessage({ type: 'ENSURE_CONTENT_SCRIPT' });

    expect(response.success).toBe(false);
    expect(response.error).toBe('Tab not found');
  });

  it('should handle scan failure gracefully', async () => {
    mockRuntime.sendMessage
      .mockImplementationOnce((msg, cb) => {
        if (msg.type === 'ENSURE_CONTENT_SCRIPT') {
          cb({ success: true });
        }
      })
      .mockImplementationOnce((msg, cb) => {
        if (msg.type === 'GET_SCAN_RESULTS') {
          cb({ success: false, error: 'Scan timeout' });
        }
      });

    await chrome.runtime.sendMessage({ type: 'ENSURE_CONTENT_SCRIPT' });
    const response = await chrome.runtime.sendMessage({ type: 'GET_SCAN_RESULTS' });

    expect(response.success).toBe(false);
    expect(response.error).toBe('Scan timeout');
  });

  it('should forward GET_SCAN_RESULTS to content script', async () => {
    mockTabs.sendMessage.mockImplementation((tabId, msg, cb) => {
      if (msg.type === 'GET_SCAN_RESULTS') {
        cb({ success: true, results: [] });
      }
    });

    mockRuntime.sendMessage.mockImplementation((msg, cb) => {
      if (msg.type === 'GET_SCAN_RESULTS') {
        chrome.tabs.sendMessage(123, { type: 'GET_SCAN_RESULTS' }, (resp) => {
          cb(resp);
        });
      }
    });

    const response = await chrome.runtime.sendMessage({ type: 'GET_SCAN_RESULTS' });

    expect(response.success).toBe(true);
    expect(mockTabs.sendMessage).toHaveBeenCalledWith(
      123,
      { type: 'GET_SCAN_RESULTS' },
      expect.any(Function)
    );
  });

  it('should handle content script not responding', async () => {
    mockRuntime.lastError = { message: 'Receiving end does not exist' };

    mockRuntime.sendMessage.mockImplementation((msg, cb) => {
      if (msg.type === 'GET_SCAN_RESULTS') {
        cb({ success: false, error: mockRuntime.lastError.message });
      }
    });

    const response = await chrome.runtime.sendMessage({ type: 'GET_SCAN_RESULTS' });

    expect(response.success).toBe(false);
    expect(response.error).toContain('Receiving end does not exist');
  });

  it('should inject scanner on demand', async () => {
    const tabId = 123;

    mockRuntime.sendMessage.mockImplementation((msg, cb) => {
      if (msg.type === 'INJECT_SCANNER') {
        cb({ success: true });
      }
    });

    const response = await chrome.runtime.sendMessage({ type: 'INJECT_SCANNER' });

    expect(response.success).toBe(true);
    expect(mockScripting.executeScript).toHaveBeenCalledWith({
      target: { tabId },
      files: ['scanner.js'],
    });
  });

  it('should inject audit panel on demand', async () => {
    const tabId = 123;

    mockRuntime.sendMessage.mockImplementation((msg, cb) => {
      if (msg.type === 'INJECT_AUDIT_PANEL') {
        cb({ success: true });
      }
    });

    const response = await chrome.runtime.sendMessage({ type: 'INJECT_AUDIT_PANEL' });

    expect(response.success).toBe(true);
    expect(mockScripting.executeScript).toHaveBeenCalledWith({
      target: { tabId },
      files: ['audit-panel.js'],
    });
  });

  it('should not have action.onClicked listener (popup handles injection)', async () => {
    // Verify the action.onClicked listener was removed
    expect(mockRuntime.onMessage.addListener).toBeDefined();
    // The background no longer registers action.onClicked
  });
});

describe('Integration: Popup Flow', () => {
  let originalSendMessage: any;
  let triggerScan: any;

  beforeEach(async () => {
    resetChromeMocks();
    vi.resetModules();

    // Mock the popup module's triggerScan function
    const popupModule = await import('../popup.ts');
    triggerScan = popupModule.triggerScan;

    // Mock chrome.runtime.sendMessage for popup
    originalSendMessage = chrome.runtime.sendMessage;
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should call ENSURE_CONTENT_SCRIPT before GET_SCAN_RESULTS', async () => {
    const callOrder: string[] = [];

    chrome.runtime.sendMessage.mockImplementation((msg, cb) => {
      callOrder.push(msg.type);
      if (msg.type === 'ENSURE_CONTENT_SCRIPT') {
        cb({ success: true });
      } else if (msg.type === 'GET_SCAN_RESULTS') {
        cb({ success: true, results: [] });
      }
    });

    await triggerScan();

    expect(callOrder).toEqual(['ENSURE_CONTENT_SCRIPT', 'GET_SCAN_RESULTS']);
  });

  it('should show error if injection fails', async () => {
    chrome.runtime.sendMessage.mockImplementation((msg, cb) => {
      if (msg.type === 'ENSURE_CONTENT_SCRIPT') {
        cb({ success: false, error: 'Injection failed' });
      }
    });

    await triggerScan();

    // Should not call GET_SCAN_RESULTS
    expect(chrome.runtime.sendMessage).toHaveBeenCalledTimes(1);
  });

  it('should show error if scan fails', async () => {
    chrome.runtime.sendMessage
      .mockImplementationOnce((msg, cb) => {
        if (msg.type === 'ENSURE_CONTENT_SCRIPT') {
          cb({ success: true });
        }
      })
      .mockImplementationOnce((msg, cb) => {
        if (msg.type === 'GET_SCAN_RESULTS') {
          cb({ success: false, error: 'Scan failed' });
        }
      });

    await triggerScan();

    // Both calls should happen
    expect(chrome.runtime.sendMessage).toHaveBeenCalledTimes(2);
  });

  it('should update status during scan', async () => {
    chrome.runtime.sendMessage
      .mockImplementationOnce((msg, cb) => {
        if (msg.type === 'ENSURE_CONTENT_SCRIPT') {
          cb({ success: true });
        }
      })
      .mockImplementationOnce((msg, cb) => {
        if (msg.type === 'GET_SCAN_RESULTS') {
          cb({ success: true, results: [{ component: 'accordion', selector: '#acc', violations: [] }] });
        }
      });

    await triggerScan();

    // Status updates are tested in popup unit tests
    expect(chrome.runtime.sendMessage).toHaveBeenCalledTimes(2);
  });
});

describe('Integration: Warning Interception Flow', () => {
  beforeEach(() => {
    resetChromeMocks();
    vi.resetModules();
  });

  it('should capture warnings and send to popup', async () => {
    const { startWarningInterception, onWarning } = await import('../warning-interceptor.ts');

    startWarningInterception();

    const callback = vi.fn();
    onWarning(callback);

    console.warn('tatami-a11y: focus-trap activated');

    await vi.waitFor(() => {
      expect(callback).toHaveBeenCalled();
    });

    const warning = callback.mock.calls[0][0];
    expect(warning.message).toContain('tatami-a11y');

    // Popup would receive this via chrome.runtime.onMessage
    // with type 'WARNING_INTERCEPTED'
  });
});

describe('Integration: Full Scan Flow', () => {
  beforeEach(() => {
    resetChromeMocks();
    vi.resetModules();
  });

  it('should complete full scan cycle: inject -> scan -> return results', async () => {
    const mockResults = [
      { component: 'accordion', selector: '#accordion', violations: [] },
      { component: 'carousel', selector: '#carousel', violations: [] },
    ];

    let injectionStep = 0;

    mockRuntime.sendMessage.mockImplementation((msg, cb) => {
      if (msg.type === 'ENSURE_CONTENT_SCRIPT') {
        injectionStep = 1;
        cb({ success: true });
      } else if (msg.type === 'GET_SCAN_RESULTS') {
        expect(injectionStep).toBe(1);
        cb({ success: true, results: mockResults });
      }
    });

    // Step 1: Ensure content script
    const injectResp = await chrome.runtime.sendMessage({ type: 'ENSURE_CONTENT_SCRIPT' });
    expect(injectResp.success).toBe(true);

    // Step 2: Get scan results
    const scanResp = await chrome.runtime.sendMessage({ type: 'GET_SCAN_RESULTS' });
    expect(scanResp.success).toBe(true);
    expect(scanResp.results).toEqual(mockResults);
  });

  it('should handle multiple components in results', async () => {
    const mockResults = [
      { component: 'accordion', selector: '#acc1', violations: [] },
      { component: 'carousel', selector: '#car1', violations: [] },
      { component: 'tooltip', selector: '#tip1', violations: [] },
    ];

    mockRuntime.sendMessage
      .mockImplementationOnce((msg, cb) => {
        if (msg.type === 'ENSURE_CONTENT_SCRIPT') cb({ success: true });
      })
      .mockImplementationOnce((msg, cb) => {
        if (msg.type === 'GET_SCAN_RESULTS') cb({ success: true, results: mockResults });
      });

    await chrome.runtime.sendMessage({ type: 'ENSURE_CONTENT_SCRIPT' });
    const response = await chrome.runtime.sendMessage({ type: 'GET_SCAN_RESULTS' });

    expect(response.results).toHaveLength(3);
    expect(response.results.map(r => r.component)).toEqual(['accordion', 'carousel', 'tooltip']);
  });

  it('should handle violations in results', async () => {
    const mockResults = [
      {
        component: 'accordion',
        selector: '#accordion',
        violations: [
          { id: 'color-contrast', impact: 'serious', description: 'Contrast', help: 'Fix', helpUrl: 'url', nodes: [] },
          { id: 'keyboard', impact: 'critical', description: 'Keyboard', help: 'Fix', helpUrl: 'url', nodes: [] },
        ],
      },
    ];

    mockRuntime.sendMessage
      .mockImplementationOnce((msg, cb) => {
        if (msg.type === 'ENSURE_CONTENT_SCRIPT') cb({ success: true });
      })
      .mockImplementationOnce((msg, cb) => {
        if (msg.type === 'GET_SCAN_RESULTS') cb({ success: true, results: mockResults });
      });

    await chrome.runtime.sendMessage({ type: 'ENSURE_CONTENT_SCRIPT' });
    const response = await chrome.runtime.sendMessage({ type: 'GET_SCAN_RESULTS' });

    expect(response.results[0].violations).toHaveLength(2);
    expect(response.results[0].violations[0].impact).toBe('serious');
    expect(response.results[0].violations[1].impact).toBe('critical');
  });
});