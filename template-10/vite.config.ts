import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), tailwindcss()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    // @templates/storefront is linked from the workspace: keep a single vue/vue-router instance
    dedupe: ['vue', 'vue-router'],
  },
  server: { host: '127.0.0.1' },
  preview: { host: '127.0.0.1' },
})
