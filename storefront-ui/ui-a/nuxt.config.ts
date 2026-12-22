import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  extends: ['../shared'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  runtimeConfig: { public: { storeKey: 'tekano' } },
  app: {
    head: {
      title: 'تکانو | فروشگاه آنلاین کالای دیجیتال',
      meta: [{ name: 'description', content: 'خرید آنلاین گوشی، لپ‌تاپ، هدفون و لوازم دیجیتال با ارسال سریع و ضمانت اصالت.' }],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },
})
