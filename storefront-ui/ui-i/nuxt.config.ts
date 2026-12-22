import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  extends: ['../shared'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  runtimeConfig: { public: { storeKey: 'satia' } },
  app: {
    head: {
      title: 'ساتیا | فروشگاه اینترنتی کالای دیجیتال',
      meta: [{ name: 'description', content: 'ساتیا؛ خرید آنلاین گوشی، لپ‌تاپ، هدفون و گجت با ارسال سریع و ضمانت اصالت.' }],
    },
  },
})
