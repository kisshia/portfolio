import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// On GitHub Pages the site lives at kisshia.github.io/portfolio/, so the build sets
// BASE_PATH=/portfolio/ there; everywhere else it stays at the root.
export default defineConfig({
  base: (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env.BASE_PATH || "/",
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom", "react-router-dom"],
        },
      },
    },
    minify: "terser",
    terserOptions: { compress: { drop_console: true, drop_debugger: true } },
  },
});
