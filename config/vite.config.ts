// config/vite.config.ts
import { defineConfig } from "vite";
import { resolve } from "path";
import { fileURLToPath } from "url";
import { copyFileSync, existsSync, cpSync, mkdirSync } from "node:fs";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const ROOT = resolve(__dirname, "..");

export default defineConfig({
  root: ROOT,
  build: {
    outDir: "dist",
    emptyOutDir: true,
    minify: false,
    sourcemap: true,
    rollupOptions: {
      input: {
        background: resolve(ROOT, "extension/background.ts"),
        content: resolve(ROOT, "extension/content.ts"),
        popup: resolve(ROOT, "extension/popup.html"),
        devtools: resolve(ROOT, "extension/devtools.html"),
        panel: resolve(ROOT, "extension/panel.html"),
        scanner: resolve(ROOT, "extension/scanner.ts"),
        "audit-panel": resolve(ROOT, "extension/audit-panel.ts"),
        "snippet-generator": resolve(ROOT, "extension/snippet-generator.ts"),
        "warning-interceptor": resolve(ROOT, "extension/warning-interceptor.ts"),
        "quick-links": resolve(ROOT, "extension/quick-links.ts"),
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
  plugins: [
    {
      name: "copy-extension-files",
      closeBundle() {
        const extensionDir = resolve(ROOT, "dist/extension");

        // Ensure extension directory exists
        if (!existsSync(extensionDir)) {
          mkdirSync(extensionDir, { recursive: true });
        }

        // Copy manifest.json to dist/extension/ directory
        const srcManifest = resolve(ROOT, "extension/manifest.json");
        const destManifest = resolve(extensionDir, "manifest.json");
        if (existsSync(srcManifest)) {
          copyFileSync(srcManifest, destManifest);
        }

        // Copy public directory contents to dist/extension/
        const srcPublic = resolve(ROOT, "extension/public");
        const destPublic = resolve(extensionDir, "public");
        if (existsSync(srcPublic)) {
          cpSync(srcPublic, destPublic, { recursive: true });
        }

        // Copy built JS files to dist/extension/
        const jsFiles = [
          "background.js",
          "content.js",
          "devtools.js",
          "panel.js",
          "popup.js",
          "scanner.js",
          "audit-panel.js",
          "snippet-generator.js",
          "warning-interceptor.js",
          "quick-links.js",
          "axe.js",
          "dist.js",
          "modulepreload-polyfill.js",
          "preload-helper.js",
        ];

        for (const jsFile of jsFiles) {
          const srcFile = resolve(ROOT, "dist", jsFile);
          const destFile = resolve(extensionDir, jsFile);
          if (existsSync(srcFile)) {
            copyFileSync(srcFile, destFile);
          }
        }
      },
    },
  ],
});
