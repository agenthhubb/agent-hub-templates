import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  extends: ['../shared'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  runtimeConfig: { public: { storeKey: 'porto' } },
  app: {
    head: {
      title: 'پرتو | خرید آسان کالای دیجیتال',
      meta: [{ name: 'description', content: 'پرتو؛ تجربه‌ای نرم و سریع از خرید آنلاین گجت و کالای دیجیتال.' }],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },
})
