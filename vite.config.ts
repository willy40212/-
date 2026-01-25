import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // 確保在雲端環境中不會清除日誌，方便從 Cloud Logging 查看啟動細節
  clearScreen: false,
  server: {
    // 重要：必須設定為 0.0.0.0 才能接受外部流量
    host: '0.0.0.0',
    // 嚴格依照環境變數設定端口，Firebase App Hosting 預設為 8080
    port: process.env.PORT ? parseInt(process.env.PORT, 10) : 8080,
    strictPort: true,
    allowedHosts: true,
  },
  preview: {
    // 生產環境預覽模式也必須保持一致
    host: '0.0.0.0',
    port: process.env.PORT ? parseInt(process.env.PORT, 10) : 8080,
    strictPort: true,
  },
  // 如果您在 index.html 使用了 esm.sh 的 importmap，
  // 建議在 build 階段將這些套件視為 external，避免 Vite 試圖在本地尋找 node_modules
  build: {
    outDir: 'dist',
    rollupOptions: {
      external: ['react', 'react-dom'],
    },
  },
});