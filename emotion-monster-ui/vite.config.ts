import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(),],
  server: {
    // 配置代理，解决开发环境下的跨域问题
    proxy: {
      // 当有 /api 前缀的请求时，会自动代理到 target 地址
      '/api': {
        target: 'http://localhost:8080', // 这里是你的 Spring Boot 后端地址
        changeOrigin: true, // 设置为 true, 服务器就能拿到正确的请求源
        // 如果你的后端 context-path 不是 /，可能需要 rewrite
        // rewrite: (path) => path.replace(/^\/api/, '') 
      },
    },
  },
})
