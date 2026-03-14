import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig(({ mode }) => ({
  build: {
    sourcemap: false,
  },
  plugins: [react()],
  test: {
    globals: true,
    environment: "happy-dom",
    setupFiles: "./vitest.setup.js",
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 6481,
    host: true,
    allowedHosts: true,
    proxy: {
      '/api': {
        // Dev mode → port 5000 (server.dev.js)
        // Production/default → port 4000 (server.js)
        target: mode === 'development'
          ? 'http://127.0.0.1:5000'
          : 'http://127.0.0.1:4000', //ganti ke localhost tidak berjalan
        changeOrigin: true,
      },
    },
  },
}))