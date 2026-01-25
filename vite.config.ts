import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // 關閉清屏以確保日誌能完整輸出到 Google Cloud Logging
  clearScreen: false,
  server: {
    // '0.0.0.0' 允許容器外部存取
    host: '0.0.0.0',
    // 嚴格讀取環境變數 PORT，Cloud Run/Firebase 預設提供 8080
    port: Number(process.env.PORT) || 8080,
    strictPort: true,
  },
  preview: {
    host: '0.0.0.0',
    port: Number(process.env.PORT) || 8080,
    strictPort: true,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // 確保不會將 React 等核心庫排除在打包之外
    rollupOptions: {
      external: [],
    },
  },
});