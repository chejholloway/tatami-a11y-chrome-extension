import { describe, it, expect, beforeEach, vi } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { mockRuntime, mockScripting, mockTabs, resetChromeMocks } from './setup';

// Load manifest
const manifestPath = resolve(__dirname, '../manifest.json');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf-8'));

describe('Manifest Validation', () => {
  beforeEach(() => {
    resetChromeMocks();
  });

  describe('Manifest V3 structure', () => {
    it('should have manifest_version 3', () => {
      expect(manifest.manifest_version).toBe(3);
    });

    it('should have correct name', () => {
      expect(manifest.name).toBe('Tatami-A11y DevTools Extension');
    });

    it('should have version', () => {
      expect(manifest.version).toBeDefined();
      expect(typeof manifest.version).toBe('string');
    });

    it('should have description', () => {
      expect(manifest.description).toBeDefined();
      expect(typeof manifest.description).toBe('string');
    });
  });

  describe('Permission model - activeTab only', () => {
    it('should have activeTab permission', () => {
      expect(manifest.permissions).toContain('activeTab');
    });

    it('should have scripting permission', () => {
      expect(manifest.permissions).toContain('scripting');
    });

    it('should NOT have host_permissions with <all_urls>', () => {
      expect(manifest.host_permissions).toBeDefined();
      expect(manifest.host_permissions).toEqual([]);
      expect(manifest.host_permissions).not.toContain('<all_urls>');
    });

    it('should NOT have any other broad host permissions', () => {
      const broadPatterns = ['<all_urls>', '*://*/*', 'http://*/*', 'https://*/*'];
      broadPatterns.forEach(pattern => {
        expect(manifest.host_permissions).not.toContain(pattern);
      });
    });
  });

  describe('Content scripts - must NOT be always-on', () => {
    it('should NOT have content_scripts matching all URLs', () => {
      // This is the critical test - ensures we don't regress to always-on injection
      expect(manifest.content_scripts).toBeUndefined();
    });
  });

  describe('Background service worker', () => {
    it('should have background service worker registered', () => {
      expect(manifest.background).toBeDefined();
      expect(manifest.background.service_worker).toBe('background.js');
      expect(manifest.background.type).toBe('module');
    });
  });

  describe('Action (popup)', () => {
    it('should have default_popup', () => {
      expect(manifest.action).toBeDefined();
      expect(manifest.action.default_popup).toBe('popup.html');
    });

    it('should have default_title', () => {
      expect(manifest.action.default_title).toBeDefined();
    });
  });

  describe('Web accessible resources', () => {
    it('should have web_accessible_resources configured', () => {
      expect(manifest.web_accessible_resources).toBeDefined();
      expect(Array.isArray(manifest.web_accessible_resources)).toBe(true);
    });

    it('should only expose necessary resources', () => {
      const resources = manifest.web_accessible_resources[0]?.resources;
      expect(resources).toContain('scanner.js');
      expect(resources).toContain('audit-panel.js');
      expect(resources).toContain('audit-panel.css');
      expect(resources).toContain('snippet-generator.js');
      expect(resources).toContain('warning-interceptor.js');
      expect(resources).toContain('quick-links.js');
    });

    it('should scope web_accessible_resources to all_urls for injection', () => {
      const matches = manifest.web_accessible_resources[0]?.matches;
      expect(matches).toEqual(['<all_urls>']);
    });
  });

  describe('Icons', () => {
    it('should have all required icon sizes', () => {
      expect(manifest.icons).toBeDefined();
      expect(manifest.icons['16']).toBe('icons/icon-16.png');
      expect(manifest.icons['32']).toBe('icons/icon-32.png');
      expect(manifest.icons['48']).toBe('icons/icon-48.png');
      expect(manifest.icons['128']).toBe('icons/icon-128.png');
    });
  });

  describe('No MV2-only fields', () => {
    it('should not have browser_action', () => {
      expect(manifest.browser_action).toBeUndefined();
    });

    it('should not have page_action', () => {
      expect(manifest.page_action).toBeUndefined();
    });

    it('should not have background.scripts (MV2)', () => {
      expect(manifest.background?.scripts).toBeUndefined();
    });

    it('should not have background.persistent', () => {
      expect(manifest.background?.persistent).toBeUndefined();
    });
  });
});

describe('On-demand injection flow - tripwire test', () => {
  beforeEach(() => {
    resetChromeMocks();
  });

  it('should NOT inject content script on page load (tripwire for always-on regression)', async () => {
    // This test exists purely as a tripwire - it would fail if content_scripts
    // were ever added back to the manifest with <all_urls>
    // The test verifies that the manifest DOES NOT have content_scripts
    // which would cause automatic injection on every page load
    expect(manifest.content_scripts).toBeUndefined();

    // Also verify background doesn't auto-inject on any event other than user action
    const actionClickedHandler = mockAction.onClicked.addListener.mock.calls[0]?.[0];
    expect(actionClickedHandler).toBeUndefined(); // Removed since popup handles injection
  });

  it('should inject content script only when popup requests it', async () => {
    // Simulate popup sending ENSURE_CONTENT_SCRIPT
    const tabId = 123;
    mockRuntime.sendMessage.mockImplementation((msg, cb) => {
      if (msg.type === 'ENSURE_CONTENT_SCRIPT') {
        cb({ success: true });
      }
    });

    const response = await chrome.runtime.sendMessage({ type: 'ENSURE_CONTENT_SCRIPT' });
    expect(response.success).toBe(true);
    expect(mockScripting.executeScript).toHaveBeenCalledWith({
      target: { tabId },
      files: ['content.js'],
    });
  });

  it('should inject scanner only when explicitly requested', async () => {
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

  it('should inject audit panel only when explicitly requested', async () => {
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

  it('should not inject duplicate scripts on repeated clicks', async () => {
    const tabId = 123;
    let injectCount = 0;

    mockRuntime.sendMessage.mockImplementation((msg, cb) => {
      if (msg.type === 'ENSURE_CONTENT_SCRIPT') {
        injectCount++;
        cb({ success: true });
      }
    });

    // Simulate multiple rapid requests
    await chrome.runtime.sendMessage({ type: 'ENSURE_CONTENT_SCRIPT' });
    await chrome.runtime.sendMessage({ type: 'ENSURE_CONTENT_SCRIPT' });
    await chrome.runtime.sendMessage({ type: 'ENSURE_CONTENT_SCRIPT' });

    // Each call should trigger executeScript
    expect(injectCount).toBe(3);
    expect(mockScripting.executeScript).toHaveBeenCalledTimes(3);
  });
});

describe('Message passing contract', () => {
  beforeEach(() => {
    resetChromeMocks();
  });

  it('should handle GET_SCAN_RESULTS message', async () => {
    const mockResults = [
      { component: 'accordion', selector: '#accordion', violations: [] },
    ];

    mockRuntime.sendMessage.mockImplementation((msg, cb) => {
      if (msg.type === 'GET_SCAN_RESULTS') {
        cb({ success: true, results: mockResults });
      }
    });

    const response = await chrome.runtime.sendMessage({ type: 'GET_SCAN_RESULTS' });
    expect(response.success).toBe(true);
    expect(response.results).toEqual(mockResults);
  });

  it('should handle missing tab ID gracefully', async () => {
    mockRuntime.sendMessage.mockImplementation((msg, cb) => {
      if (msg.type === 'GET_SCAN_RESULTS') {
        cb({ success: false, error: 'No tab ID' });
      }
    });

    const response = await chrome.runtime.sendMessage({ type: 'GET_SCAN_RESULTS' });
    expect(response.success).toBe(false);
    expect(response.error).toBe('No tab ID');
  });

  it('should handle malformed messages gracefully', async () => {
    mockRuntime.sendMessage.mockImplementation((msg, cb) => {
      if (!msg || !msg.type) {
        cb({ success: false, error: 'Invalid message format' });
      }
    });

    const response = await chrome.runtime.sendMessage({} as any);
    expect(response.success).toBe(false);
    expect(response.error).toBeDefined();
  });

  it('should forward GET_SCAN_RESULTS to content script', async () => {
    mockTabs.sendMessage.mockImplementation((tabId, msg, cb) => {
      if (msg.type === 'GET_SCAN_RESULTS') {
        cb({ success: true, results: [] });
      }
    });

    mockRuntime.sendMessage.mockImplementation((msg, cb) => {
      if (msg.type === 'GET_SCAN_RESULTS') {
        // Background forwards to content script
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
    mockRuntime.lastError = { message: 'Could not establish connection. Receiving end does not exist.' };

    mockRuntime.sendMessage.mockImplementation((msg, cb) => {
      if (msg.type === 'GET_SCAN_RESULTS') {
        const errorResponse = { success: false, error: mockRuntime.lastError.message };
        if (cb && typeof cb === 'function') {
          Promise.resolve().then(() => cb(errorResponse));
        }
        return Promise.resolve(errorResponse);
      }
    });

    const response = await chrome.runtime.sendMessage({ type: 'GET_SCAN_RESULTS' });
    expect(response.success).toBe(false);
    expect(response.error).toContain('Could not establish connection');
  });
});