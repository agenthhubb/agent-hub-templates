import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  extends: ['../shared'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  runtimeConfig: { public: { storeKey: 'zig' } },
  app: {
    head: {
      title: 'زیگ | گجت، صدا، سبک زندگی',
      meta: [{ name: 'description', content: 'زیگ؛ فروشگاه آنلاین گجت‌ها و کالای دیجیتال منتخب با ارسال سریع.' }],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },
})
