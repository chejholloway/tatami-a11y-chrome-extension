import { defineConfig } from "vitest/config";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const ROOT = path.resolve(__dirname, "..");

export default defineConfig({
  root: ROOT,
  test: {
    environment: "jsdom",
    globals: true,
    include: ["extension/**/*.test.ts"],
    exclude: ["extension/test/e2e/**", "node_modules/**"],
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html"],
      include: ["extension/**/*.ts"],
      exclude: ["extension/**/*.test.ts", "extension/**/*.d.ts"],
    },
    setupFiles: ["extension/test/setup.ts"],
  },
});
