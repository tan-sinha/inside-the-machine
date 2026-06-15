import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vercel auto-detects Vite; no extra deploy config needed.
// three.js is split into its own chunk so app-code changes
// don't invalidate the (large, rarely-changing) engine bundle.
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: { three: ["three"] },
      },
    },
  },
});
