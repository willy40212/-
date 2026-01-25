import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 解析 Cloud Run 提供的 PORT 環境變數
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 8080;

export default defineConfig({
  plugins: [react()],
  // 禁止清屏，保留所有啟動日誌以便在 Cloud Logging 中除錯
  clearScreen: false,
  server: {
    host: '0.0.0.0',
    port: PORT,
    strictPort: true,
  },
  preview: {
    host: '0.0.0.0',
    port: PORT,
    strictPort: true,
    // 允許所有主機名存取，防止 Cloud Run 的健康檢查 IP 被拒絕
    allowedHosts: true,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      external: [],
    }
  }
});