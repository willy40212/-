import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Cloud Run 環境必須監聽 0.0.0.0 才能從容器外部接收流量
    host: '0.0.0.0',
    // 優先使用雲端環境提供的 PORT 變數，若無則預設為 8080
    port: parseInt(process.env.PORT || '8080', 10),
    // 關閉嚴格端口檢查，增加在容器環境中的啟動成功率
    strictPort: false,
    // 允許所有主機存取，解決 Firebase 代理轉發時可能產生的安全攔截
    allowedHosts: true,
    cors: true,
  },
  preview: {
    host: '0.0.0.0',
    port: parseInt(process.env.PORT || '8080', 10),
    strictPort: false,
  },
});