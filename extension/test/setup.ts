import { vi, beforeEach, afterEach } from "vitest";

// Mock chrome.runtime
const mockRuntime = {
  onMessage: {
    addListener: vi.fn((listener) => {
      mockRuntime.onMessage.listeners.push(listener);
    }),
    removeListener: vi.fn((listener) => {
      const idx = mockRuntime.onMessage.listeners.indexOf(listener);
      if (idx >= 0) mockRuntime.onMessage.listeners.splice(idx, 1);
    }),
    listeners: [],
  },
  onConnect: {
    addListener: vi.fn(),
    removeListener: vi.fn(),
  },
  sendMessage: vi.fn((message, callback) => {
    mockRuntime.sendMessage.lastCallback = callback;
    mockRuntime.sendMessage.lastMessage = message;
    if (callback) {
      Promise.resolve().then(() => callback({ success: true, results: [] }));
    }
    return Promise.resolve({ success: true, results: [] });
  }),
  connect: vi.fn(() => ({
    onMessage: {
      addListener: vi.fn(),
      removeListener: vi.fn(),
    },
    onDisconnect: {
      addListener: vi.fn(),
      removeListener: vi.fn(),
    },
    postMessage: vi.fn(),
  })),
  lastError: null,
  getManifest: vi.fn(() => ({
    name: "Tatami-A11y DevTools Extension",
    version: "0.1.0",
    manifest_version: 3,
  })),
};

const mockScripting = {
  executeScript: vi.fn().mockResolvedValue([]),
};

const mockTabs = {
  sendMessage: vi.fn((tabId, message, callback) => {
    if (callback) {
      Promise.resolve().then(() => callback({ success: true, results: [] }));
    }
    return Promise.resolve({ success: true, results: [] });
  }),
  query: vi.fn().mockResolvedValue([{ id: 1, url: "https://example.com" }]),
};

const mockAction = {
  onClicked: {
    addListener: vi.fn(),
    removeListener: vi.fn(),
  },
  setPopup: vi.fn(),
  setTitle: vi.fn(),
};

const mockStorage = {
  local: {
    get: vi.fn().mockResolvedValue({}),
    set: vi.fn().mockResolvedValue(undefined),
    remove: vi.fn().mockResolvedValue(undefined),
  },
};

const mockI18n = {
  getMessage: vi.fn((key) => key),
  getUILanguage: vi.fn(() => "en"),
  detectLanguage: vi.fn().mockResolvedValue({ language: "en", languages: ["en"] }),
};

const mockDevtools = {
  panels: {
    create: vi.fn(),
  },
  inspectedWindow: {
    tabId: 123,
    eval: vi.fn(),
  },
};

Object.defineProperty(globalThis, "chrome", {
  value: {
    runtime: mockRuntime,
    scripting: mockScripting,
    tabs: mockTabs,
    action: mockAction,
    storage: mockStorage,
    i18n: mockI18n,
    devtools: mockDevtools,
  },
  writable: true,
  configurable: true,
});

// Mock console.warn for warning interceptor tests
const originalWarn = console.warn;
globalThis.console.warn = vi.fn((...args: unknown[]) => {
  originalWarn.apply(console, args);
});

// Don't mock document.createElement globally - it causes infinite recursion
// Instead, individual tests can create real DOM elements

// Reset mocks before each test
beforeEach(() => {
  vi.clearAllMocks();

  // Default implementations
  mockRuntime.sendMessage.mockImplementation((message, callback) => {
    if (callback) {
      Promise.resolve().then(() => callback({ success: true, results: [] }));
    }
    return Promise.resolve({ success: true, results: [] });
  });

  mockTabs.sendMessage.mockImplementation((tabId, message, callback) => {
    if (callback) {
      Promise.resolve().then(() => callback({ success: true, results: [] }));
    }
    return Promise.resolve({ success: true, results: [] });
  });

  mockScripting.executeScript.mockResolvedValue([]);
  mockTabs.query.mockResolvedValue([{ id: 1, url: "https://example.com" }]);

  // Restore onMessage listener plumbing (resetAllMocks in afterEach strips these)
  mockRuntime.onMessage.addListener.mockImplementation((listener) => {
    mockRuntime.onMessage.listeners.push(listener);
  });
  mockRuntime.onMessage.removeListener.mockImplementation((listener) => {
    const idx = mockRuntime.onMessage.listeners.indexOf(listener);
    if (idx >= 0) mockRuntime.onMessage.listeners.splice(idx, 1);
  });
  mockRuntime.onConnect.addListener.mockImplementation(() => ({
    onMessage: { addListener: vi.fn(), removeListener: vi.fn() },
    onDisconnect: { addListener: vi.fn(), removeListener: vi.fn() },
    postMessage: vi.fn(),
  }));

  // Reset runtime.lastError
  mockRuntime.lastError = null;

  // Reset onMessage listeners array
  mockRuntime.onMessage.listeners = [];

  // Reset onConnect listener
  mockRuntime.onConnect.addListener.mockClear();
});

afterEach(() => {
  vi.resetAllMocks();
});

// Helper to create mock element using real DOM
export function createMockElement(attrs: Record<string, string> = {}): HTMLElement {
  const el = document.createElement("div");
  Object.entries(attrs).forEach(([key, value]) => {
    el.setAttribute(key, value);
  });
  return el;
}

// Helper to create mock component element
export function createMockComponentElement(componentName: string): HTMLElement {
  return createMockElement({ "data-tatami-component": componentName });
}

// Helper to simulate message passing with proper callback
export function simulateMessage(type: string, data: unknown = {}): Promise<unknown> {
  return new Promise((resolve) => {
    mockRuntime.sendMessage.mockImplementationOnce((msg, cb) => {
      if (msg.type === type) {
        cb(data);
        resolve(data);
      }
    });
  });
}

// Helper to reset chrome mocks
export function resetChromeMocks(): void {
  mockRuntime.sendMessage.mockClear();
  mockTabs.sendMessage.mockClear();
  mockScripting.executeScript.mockClear();
  mockAction.onClicked.addListener.mockClear();
  mockRuntime.onMessage.addListener.mockClear();
  mockRuntime.onConnect.addListener.mockImplementation(() => ({
    onMessage: { addListener: vi.fn(), removeListener: vi.fn() },
    onDisconnect: { addListener: vi.fn(), removeListener: vi.fn() },
    postMessage: vi.fn(),
  }));
  mockRuntime.onMessage.listeners = [];
  mockRuntime.lastError = null;
  mockDevtools.panels.create.mockClear();
  mockDevtools.inspectedWindow.eval.mockClear();
}

export { mockRuntime, mockScripting, mockTabs, mockAction, mockStorage, mockI18n, mockDevtools };
