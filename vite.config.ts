import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        popup: resolve(__dirname, "index.html"),
        background: resolve(__dirname, "src/chrome/background.ts"),
        contentScript: resolve(__dirname, "src/chrome/contentScript.ts"),
      },
      output: {
        entryFileNames: "[name].js",
      },
    },
  },
});
