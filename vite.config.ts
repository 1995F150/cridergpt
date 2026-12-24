
import { buildSystems } from "./scripts/build-systems.mjs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { existsSync } from "node:fs";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode, command }) => ({
  server: {
    host: "::",
    port: 8080,
    watch: {
      usePolling: false,
      interval: 100,
      ignored: [
        '**/node_modules/**',
        '**/dist/**',
        '**/.git/**',
        '**/coverage/**',
        '**/build/**'
      ]
    }
  },
  plugins: [
    react(),
    {
      name: "cridergpt-systems",
      closeBundle: () => command === "build" ? buildSystems("dist") : undefined,
      configurePreviewServer(server) {
        server.middlewares.use((req, _res, next) => {
          const [pathname, query] = (req.url ?? "").split("?");
          if (/^\/(?:systems|founder|technology|research|projects|newsroom|history|press)(?:\/[a-z0-9-]+){0,2}$/.test(pathname)
            && existsSync(path.resolve("dist", "." + pathname, "index.html"))) {
            req.url = pathname + "/index.html" + (query ? "?" + query : "");
          }
          next();
        });
      },
    },
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  base: './',
  build: {
    rollupOptions: {
      onwarn(warning, warn) {
        // Suppress certain warnings to reduce noise
        if (warning.code === 'MODULE_LEVEL_DIRECTIVE') {
          return;
        }
        warn(warning);
      }
    }
  }
}));
