import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  root: "client",
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "client/src"),
    },
  },
  build: {
    outDir: "../dist",
    emptyOutDir: true,
  },
  server: {
    host: '0.0.0.0',
    port: 5000,
    allowedHosts: ['89c3bb69-254e-4de0-aa42-3a2c6e2a2a64-00-1ndfoa4sl0z0s.janeway.replit.dev', 'localhost', '127.0.0.1', '.replit.dev'],
  },
});