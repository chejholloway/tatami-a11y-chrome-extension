import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['extension/**/*.test.ts'],
    exclude: ['extension/test/e2e/**', 'node_modules/**'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      include: ['extension/**/*.ts'],
      exclude: ['extension/**/*.test.ts', 'extension/**/*.d.ts'],
    },
    setupFiles: ['extension/test/setup.ts'],
  },
});