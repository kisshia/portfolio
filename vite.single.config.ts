// Builds the whole site as ONE self-contained HTML file (used for in-chat previews).
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

export default defineConfig({
  base: "./",
  define: { "import.meta.env.VITE_PREVIEW": JSON.stringify("1") },
  plugins: [react(), viteSingleFile()],
  build: { outDir: "dist-single", chunkSizeWarningLimit: 10000, assetsInlineLimit: 100000000 },
});
