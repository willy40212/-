import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Cloud Run 必須監聽由環境變數提供的 PORT
const PORT = Number(process.env.PORT) || 8080;

export default defineConfig({
  plugins: [react()],
  clearScreen: false,
  server: {
    host: '0.0.0.0',
    port: PORT,
    strictPort: true,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: PORT,
    strictPort: true,
    allowedHosts: true,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsDir: 'assets',
    sourcemap: false,
  }
});