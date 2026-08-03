// vite.config.ts
import { defineConfig } from "vite";
import { resolve } from "path";
import { fileURLToPath } from "url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  build: {
    outDir: "dist",
    emptyOutDir: true,
    minify: false,
    sourcemap: true,
    rollupOptions: {
      input: {
        background: resolve(__dirname, "extension/background.ts"),
        content: resolve(__dirname, "extension/content.ts"),
        popup: resolve(__dirname, "extension/popup.html"),
        devtools: resolve(__dirname, "extension/devtools.html"),
        panel: resolve(__dirname, "extension/panel.html"),
        scanner: resolve(__dirname, "extension/scanner.ts"),
        "audit-panel": resolve(__dirname, "extension/audit-panel.ts"),
        "snippet-generator": resolve(__dirname, "extension/snippet-generator.ts"),
        "warning-interceptor": resolve(__dirname, "extension/warning-interceptor.ts"),
        "quick-links": resolve(__dirname, "extension/quick-links.ts"),
      },
      output: {
        entryFileNames: "[name].js",
        chunkFileNames: "[name].js",
        assetFileNames: "[name].[ext]",
      },
    },
  },
  publicDir: "extension/public",
  assetsInclude: ["**/*.woff2"],
});
