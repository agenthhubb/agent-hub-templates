// Shared layer: mock catalog, cart / wishlist / compare state, formatting helpers.
// Both storefront UIs extend this layer, so business logic lives in one place.
export default defineNuxtConfig({
  runtimeConfig: { public: { storeKey: 'store' } },
  app: {
    head: {
      htmlAttrs: { lang: 'fa', dir: 'rtl' },
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300..900&display=swap' },
      ],
      script: [
        {
          // Apply the saved theme before first paint to avoid a light/dark flash.
          innerHTML: "try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}",
          tagPosition: 'head',
        },
      ],
    },
  },
})
