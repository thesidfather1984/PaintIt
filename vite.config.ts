import { defineConfig } from "vite";

// PaintIt — Vite configuration.
// Scaffolding only: no plugins or game-specific setup yet.
export default defineConfig({
  server: {
    port: 5173,
    open: true,
  },
  build: {
    outDir: "dist",
    target: "es2022",
  },
});
