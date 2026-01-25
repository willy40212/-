import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 解析 Cloud Run 提供的 PORT 環境變數，預設為 8080
const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 8080;

export default defineConfig({
  plugins: [react()],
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
    // 必須允許所有主機，否則 Cloud Run 的健康檢查會失敗 (返回 403)
    allowedHosts: true,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // 確保資源路徑正確
    assetsDir: 'assets',
  }
});