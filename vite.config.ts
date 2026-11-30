import { fileURLToPath, URL } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  build: {
    chunkSizeWarningLimit: 600,
    target: "es2020",
    rollupOptions: {
      output: {
        // Long-lived vendor chunks: the app code can change without re-downloading them.
        manualChunks: { react: ["react", "react-dom", "react-router-dom"], gsap: ["gsap"], three: ["three"] },
      },
    },
  },
});
