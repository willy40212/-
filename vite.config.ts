import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 確保精確讀取 Cloud Run 注入的 PORT，否則預設為 8080
const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 8080;

export default defineConfig({
  plugins: [react()],
  // 停用清屏以便在 Google Cloud Logging 中完整保留啟動日誌
  clearScreen: false,
  server: {
    // 必須使用 '0.0.0.0' 才能在容器環境中接受外部連線
    host: '0.0.0.0',
    port: port,
    strictPort: true,
  },
  preview: {
    host: '0.0.0.0',
    port: port,
    strictPort: true,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // 確保所有依賴正常打包，移除可能干擾的 external 配置
    rollupOptions: {
      external: [],
    },
  },
});