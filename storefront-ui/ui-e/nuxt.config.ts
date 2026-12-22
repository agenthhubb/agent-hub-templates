import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  extends: ['../shared'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  runtimeConfig: { public: { storeKey: 'mino' } },
  app: {
    head: {
      title: 'مینو — اشیای خوب دیجیتال',
      meta: [{ name: 'description', content: 'مینو؛ گزیده‌ای کوچک از گجت‌های خوش‌ساخت، بدون شلوغی.' }],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },
})
