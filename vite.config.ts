import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 取得環境變數中的 PORT，Firebase/Cloud Run 預設為 8080
const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 8080;

export default defineConfig({
  plugins: [react()],
  // 關閉清屏以保留部署日誌
  clearScreen: false,
  server: {
    // '0.0.0.0' 允許外部訪問容器
    host: '0.0.0.0',
    port: port,
    strictPort: true,
    // 允許所有 Host Header，避免負載平衡器轉發時被拒絕
    allowedHosts: true,
  },
  preview: {
    // 生產環境預覽同樣需要設定，因為許多部署腳本會執行 npm start (vite preview)
    host: '0.0.0.0',
    port: port,
    strictPort: true,
    allowedHosts: true,
  },
  build: {
    outDir: 'dist',
    minify: 'esbuild',
    // 確保所有依賴正常打包
    rollupOptions: {
      external: [],
    },
  },
});