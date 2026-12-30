import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    port: 4321,
  },
  preview: {
    port: 4321,
  },
  build: {
    // The client-side search atlas ships the complete aircraft index,
    // taxonomy, families and weapon catalogue (179 aircraft after v0.3).
    // Gzip is roughly a third of the raw size; keep the warning threshold
    // aligned with that design.
    chunkSizeWarningLimit: 1200,
  },
});
