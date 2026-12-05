import { computed, reactive, watch } from 'vue'
import { useCatalog } from '../context'
import type { Product } from '../types'

/**
 * Demo storefront state (cart, wishlist, compare list), persisted per browser.
 * A real store swaps this for its cart API; blocks only use the functions returned here.
 *
 * Cart keys are `productId` or `productId|variant` (e.g. a colour name), so the same
 * phone in two colours makes two cart lines.
 */
export interface ShopState {
  wishlist: string[]
  cart: Record<string, number>
  compare: string[]
}

export interface ShopStoreOptions {
  /** localStorage key, unique per template */
  key: string
  /** demo content for a first visit (e.g. a few items already in the cart) */
  seed?: Partial<ShopState>
  /** most products the compare table takes (default 4) */
  compareLimit?: number
}

export interface CartLine {
  key: string
  product: Product
  variant?: string
  qty: number
}

const SEP = '|'

/** Cart key for a product and an optional variant (colour, size…). */
export function cartKey(productId: string, variant?: string): string {
  return variant ? `${productId}${SEP}${variant}` : productId
}

function splitKey(key: string): { id: string; variant?: string } {
  const at = key.indexOf(SEP)
  return at < 0 ? { id: key } : { id: key.slice(0, at), variant: key.slice(at + 1) }
}

/** Shipping fee for a cart total: free above the threshold (0 = never free). */
export function shippingFor(total: number, fee: number, freeOver: number): number {
  if (total <= 0) return 0
  return freeOver > 0 && total >= freeOver ? 0 : fee
}

export function createShopStore(options: ShopStoreOptions) {
  const compareLimit = options.compareLimit ?? 4
  const empty = (): ShopState => ({ wishlist: [], cart: {}, compare: [] })

  function load(): ShopState {
    try {
      const raw = localStorage.getItem(options.key)
      if (raw) return { ...empty(), ...(JSON.parse(raw) as Partial<ShopState>) }
    } catch {
      /* private mode / corrupted value → fall back to the seed */
    }
    return { ...empty(), ...structuredClone(options.seed ?? {}) }
  }

  const state = reactive<ShopState>(load())
  watch(
    state,
    () => {
      try {
        localStorage.setItem(options.key, JSON.stringify(state))
      } catch {
        /* storage full or blocked: keep the in-memory state */
      }
    },
    { deep: true },
  )

  const cartCount = computed(() => Object.values(state.cart).reduce((sum, n) => sum + n, 0))
  const wishlistIds = computed(() => [...state.wishlist])
  const compareIds = computed(() => [...state.compare])

  function useShop() {
    return {
      isWished: (id: string) => state.wishlist.includes(id),
      toggleWish(id: string) {
        const i = state.wishlist.indexOf(id)
        if (i >= 0) state.wishlist.splice(i, 1)
        else state.wishlist.push(id)
      },
      /** quantity of one cart line (`cartKey(id, variant)`) */
      quantity: (key: string) => state.cart[key] ?? 0,
      /** true when any line of this product is in the cart */
      inCart: (id: string) => Object.keys(state.cart).some((key) => splitKey(key).id === id),
      setQuantity(key: string, qty: number) {
        if (qty <= 0) delete state.cart[key]
        else state.cart[key] = Math.min(Math.round(qty), 99)
      },
      toggleCart(key: string) {
        if (state.cart[key]) delete state.cart[key]
        else state.cart[key] = 1
      },
      clearCart() {
        for (const key of Object.keys(state.cart)) delete state.cart[key]
      },
      cartCount,
      wishlistIds,
      compareIds,
      compareLimit,
      isCompared: (id: string) => state.compare.includes(id),
      /** returns false when the list is full and the product was not added */
      toggleCompare(id: string): boolean {
        const i = state.compare.indexOf(id)
        if (i >= 0) {
          state.compare.splice(i, 1)
          return true
        }
        if (state.compare.length >= compareLimit) return false
        state.compare.push(id)
        return true
      },
      clearCompare() {
        state.compare.splice(0)
      },
    }
  }

  /** Cart lines resolved against the catalog, with totals (Toman). Out-of-stock lines are listed but not charged. */
  function useCart() {
    const catalog = useCatalog()
    const lines = computed<CartLine[]>(() =>
      Object.entries(state.cart).flatMap(([key, qty]) => {
        const { id, variant } = splitKey(key)
        const product = catalog.value.products.find((p) => p.id === id)
        return product ? [{ key, product, variant, qty }] : []
      }),
    )
    const payable = computed(() => lines.value.filter((l) => l.product.inStock))
    /** list price (before discounts) */
    const subtotal = computed(() => payable.value.reduce((sum, l) => sum + (l.product.compareAtPrice ?? l.product.price) * l.qty, 0))
    const discount = computed(() =>
      payable.value.reduce((sum, l) => sum + Math.max(0, (l.product.compareAtPrice ?? l.product.price) - l.product.price) * l.qty, 0),
    )
    const total = computed(() => subtotal.value - discount.value)
    const count = computed(() => payable.value.reduce((sum, l) => sum + l.qty, 0))
    return { lines, subtotal, discount, total, count }
  }

  return { useShop, useCart }
}
