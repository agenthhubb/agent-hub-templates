import { effectScope, ref, watch, type Ref } from 'vue'

/** state that survives a reload; everything else lives until the tab closes */
const PERSISTED = new Set(['cart', 'cart-coupon', 'wishlist', 'compare', 'auth-user', 'recent'])

const states = new Map<string, Ref<unknown>>()
/** keeps saving after the component that first asked for a state is gone */
const scope = effectScope(true)
let prefix = 'store:'

/** Every template keeps its own cart and account: `tekano:cart`, `zig:cart`… */
export function setStoreKey(key: string) {
  prefix = `${key}:`
}

/** One shared ref per key, created on first use. */
export function useState<T>(key: string, init: () => T): Ref<T> {
  const existing = states.get(key)
  if (existing) return existing as Ref<T>

  const state = ref(init()) as Ref<T>
  states.set(key, state)
  if (PERSISTED.has(key)) {
    try {
      const saved = localStorage.getItem(prefix + key)
      if (saved !== null) state.value = JSON.parse(saved)
    } catch {}
    scope.run(() =>
      watch(
        state,
        (value) => {
          try {
            localStorage.setItem(prefix + key, JSON.stringify(value ?? null))
          } catch {}
        },
        { deep: true },
      ),
    )
  }
  return state
}
