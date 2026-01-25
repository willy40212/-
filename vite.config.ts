import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Cloud Run 預設提供 PORT 環境變數，通常為 8080
const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 8080;

export default defineConfig({
  plugins: [react()],
  clearScreen: false,
  server: {
    host: '0.0.0.0',
    port: port,
    strictPort: true,
    // 解決 Cloud Run 健康檢查超時 (403 Forbidden)
    allowedHosts: true,
    hmr: false,
  },
  preview: {
    host: '0.0.0.0',
    port: port,
    strictPort: true,
    // 必須允許所有主機存取，否則 Cloud Run 的內部機器無法通過連線測試
    allowedHosts: true,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsDir: 'assets',
    sourcemap: false,
  }
});