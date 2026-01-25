import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Cloud Run 預設會提供 PORT 環境變數，通常為 8080
const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 8080;

export default defineConfig({
  plugins: [react()],
  // 關閉清屏，確保所有啟動 log 都能輸出到 Cloud Logging 方便除錯
  clearScreen: false,
  server: {
    host: '0.0.0.0',
    port: port,
    strictPort: true,
  },
  preview: {
    host: '0.0.0.0',
    port: port,
    strictPort: true,
    // 關鍵：允許所有主機名連線，解決 Cloud Run 健康檢查可能因 hostname 不符而被拒絕的問題
    allowedHosts: true,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // 確保所有依賴正常打包
    rollupOptions: {
      external: [],
    },
  },
});