import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  // Keep Vite anchored to this project even when the dev command is started
  // from a different working directory.
  root,
  publicDir: path.resolve(root, "public"),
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
});
