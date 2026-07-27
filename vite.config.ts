import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    tailwindcss(),
  ],

  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },

  server:
    command === "serve"
      ? {
          proxy: {
            "/api": {
              target: "http://127.0.0.1:8788",
              changeOrigin: true,
            },
          },
        }
      : undefined,
}));