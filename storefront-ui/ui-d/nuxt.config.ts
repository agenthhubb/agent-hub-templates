import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  extends: ['../shared'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  runtimeConfig: { public: { storeKey: 'volt' } },
  app: {
    head: {
      title: 'ولت | فروشگاه تخصصی تکنولوژی',
      meta: [{ name: 'description', content: 'ولت؛ مشخصات دقیق، مقایسه سریع، خرید مطمئن کالای دیجیتال.' }],
      link: [{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;800&display=swap' }],
      // Volt is dark by default unless the visitor picked light before.
      script: [{ innerHTML: "try{if(!localStorage.getItem('theme'))document.documentElement.classList.add('dark')}catch(e){}", tagPosition: 'head' }],
    },
  },
})
