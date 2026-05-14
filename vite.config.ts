import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'  // 如果使用 Tailwind v4

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), tailwindcss()],
})
