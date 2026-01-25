import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 解析 Cloud Run 提供的 PORT 環境變數，確保其為數字
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 8080;

export default defineConfig({
  plugins: [react()],
  // 禁止清屏，保留所有啟動日誌以便於 Google Cloud Logging 追蹤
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
    // 允許所有主機存取，防止 Cloud Run 的自動生成的 URL 被拒絕連線
    allowedHosts: true
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // 確保所有資源正確打包到生產環境
    rollupOptions: {
      external: [],
    }
  }
});