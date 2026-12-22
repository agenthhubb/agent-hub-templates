import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  extends: ['../shared'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  runtimeConfig: { public: { storeKey: 'piko' } },
  app: {
    head: {
      title: 'پیکو | فروشگاه اینترنتی کالای دیجیتال',
      meta: [{ name: 'description', content: 'پیکو؛ خرید آنلاین گوشی، لپ‌تاپ، هدفون و گجت با ارسال سریع و ضمانت اصالت.' }],
    },
  },
})
