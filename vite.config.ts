import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Cloud Run / Firebase App Hosting 必須監聽 0.0.0.0
    host: '0.0.0.0',
    // 強制轉換 PORT 為數字，預設 8080
    port: Number(process.env.PORT) || 8080,
    // 嚴格執行端口，避免自動跳轉導致健康檢查失敗
    strictPort: true,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: Number(process.env.PORT) || 8080,
    strictPort: true,
  },
});