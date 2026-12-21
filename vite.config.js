import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const repository = process.env.GITHUB_REPOSITORY?.split("/")[1];
const inferredBase = repository && !repository.endsWith(".github.io") ? `/${repository}/` : "/";
const base = process.env.VITE_BASE_PATH || inferredBase;

export default defineConfig({
  // Keep Vite anchored to this project even when the dev command is started
  // from a different working directory.
  root,
  publicDir: path.resolve(root, "public"),
  base,
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(root, "src"),
    },
  },
  server: {
    port: 5173,
    strictPort: true,
    host: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("/node_modules/recharts/")) return "charts";
          if (id.includes("/node_modules/victory-vendor/") || id.includes("/node_modules/recharts-scale/")) return "chart-utils";
        },
      },
    },
  },
});
