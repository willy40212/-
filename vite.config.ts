import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * 針對 Cloud Run 與 Firebase App Hosting 的部署優化
 * 
 * 1. host: '0.0.0.0' - 這是 Cloud Run 路由能找到容器的唯一方式。
 * 2. port: Number(process.env.PORT || 8080) - 確保讀取系統分配的端口，預設 8080。
 * 3. strictPort: true - 防止端口被佔用時 Vite 自動切換到其他端口導致健康檢查失效。
 */
export default defineConfig({
  plugins: [react()],
  // 保持日誌清晰，方便在 Google Cloud Logging 中排錯
  clearScreen: false,
  server: {
    host: '0.0.0.0',
    port: Number(process.env.PORT || 8080),
    strictPort: true,
  },
  preview: {
    host: '0.0.0.0',
    port: Number(process.env.PORT || 8080),
    strictPort: true,
  },
  build: {
    outDir: 'dist',
    // 移除之前的 external 設定，確保所有依賴都被打包進 bundle，這是部署成功的核心關鍵
    rollupOptions: {
      external: [],
    },
    // 關閉 terser 以外的複雜設定，確保建置速度與穩定性
    minify: 'esbuild',
  },
});