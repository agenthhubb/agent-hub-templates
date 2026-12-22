// Persist storefront state (cart, wishlist, compare, user, recent views) in localStorage.
const KEYS = ['cart', 'cart-coupon', 'wishlist', 'compare', 'auth-user', 'recent'] as const

export default defineNuxtPlugin((nuxtApp) => {
  const prefix = `${(useRuntimeConfig().public.storeKey as string) || 'store'}:`
  nuxtApp.hook('app:mounted', () => {
    for (const key of KEYS) {
      const state = useState(key)
      try {
        const raw = localStorage.getItem(prefix + key)
        if (raw !== null) state.value = JSON.parse(raw)
      } catch {}
      watch(state, (v) => {
        try {
          localStorage.setItem(prefix + key, JSON.stringify(v ?? null))
        } catch {}
      }, { deep: true })
    }
  })
})
