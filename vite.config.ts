import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Cloud Run 預設提供 PORT 環境變數，通常為 8080
const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 8080;

export default defineConfig({
  plugins: [react()],
  clearScreen: false,
  server: {
    host: '0.0.0.0',
    port: port,
    strictPort: true,
    allowedHosts: true,
    hmr: false, // 生產環境不需熱更新
  },
  preview: {
    host: '0.0.0.0',
    port: port,
    strictPort: true,
    allowedHosts: true,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsDir: 'assets',
    // 關閉 source map 以加快容器啟動速度
    sourcemap: false,
  }
});