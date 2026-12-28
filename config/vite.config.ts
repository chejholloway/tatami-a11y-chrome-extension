// config/vite.config.ts
import { build, defineConfig } from "vite";
import { resolve } from "path";
import { fileURLToPath } from "url";
import { copyFileSync, existsSync, cpSync, mkdirSync, readdirSync, readFileSync } from "node:fs";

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
  plugins: [
    {
      name: "copy-extension-files",
      async closeBundle() {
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

        // Copy built JS files, including shared chunks, to dist/extension/
        for (const file of readdirSync(resolve(ROOT, "dist"))) {
          if (file.endsWith(".js"))
            copyFileSync(resolve(ROOT, "dist", file), resolve(extensionDir, file));
        }

        // Scripts injected into pages run as classic scripts, which cannot
        // `import`, so each one is bundled into a single file.
        for (const name of ["content", "page-warnings"]) {
          await build({
            configFile: false,
            root: ROOT,
            publicDir: false,
            logLevel: "warn",
            build: {
              outDir: extensionDir,
              emptyOutDir: false,
              minify: false,
              rollupOptions: {
                input: resolve(ROOT, `extension/${name}.ts`),
                output: { format: "iife", entryFileNames: `${name}.js` },
              },
            },
          });
        }

        // Stores reject packages whose manifest names a missing file
        const manifest = JSON.parse(readFileSync(srcManifest, "utf8"));
        const referenced: Array<string> = [
          manifest.background.service_worker,
          manifest.action.default_popup,
          manifest.devtools_page,
          ...Object.values<string>(manifest.icons),
        ];
        const missing = referenced.filter((file) => !existsSync(resolve(extensionDir, file)));
        if (missing.length > 0) {
          throw new Error(
            `manifest.json names files missing from the build: ${missing.join(", ")}`,
          );
        }
      },
    },
  ],
});
