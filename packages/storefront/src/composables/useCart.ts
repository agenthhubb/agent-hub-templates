import { computed } from 'vue'
import { FREE_SHIPPING_THRESHOLD, getProductById } from '../data/catalog'
import { useState } from '../state'
import { useToast } from './useToast'

export interface CartLine {
  productId: number
  qty: number
  color?: string
}

export function useCart() {
  const lines = useState<CartLine[]>('cart', () => [])
  const coupon = useState<string | null>('cart-coupon', () => null)

  const items = computed(() =>
    lines.value
      .map((l) => ({ ...l, product: getProductById(l.productId)! }))
      .filter((l) => l.product),
  )
  const count = computed(() => lines.value.reduce((s, l) => s + l.qty, 0))
  const subtotal = computed(() => items.value.reduce((s, l) => s + l.product.price * l.qty, 0))
  const listTotal = computed(() => items.value.reduce((s, l) => s + (l.product.oldPrice ?? l.product.price) * l.qty, 0))
  const savings = computed(() => listTotal.value - subtotal.value)
  const couponDiscount = computed(() => (coupon.value ? Math.round(subtotal.value * 0.1) : 0))
  const freeShippingLeft = computed(() => Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal.value))

  function add(productId: number, qty = 1, color?: string) {
    const line = lines.value.find((l) => l.productId === productId && l.color === color)
    if (line) line.qty += qty
    else lines.value.push({ productId, qty, color })
    useToast().push('به سبد خرید اضافه شد', 'success')
  }
  function setQty(productId: number, qty: number, color?: string) {
    const line = lines.value.find((l) => l.productId === productId && l.color === color)
    if (!line) return
    if (qty <= 0) remove(productId, color)
    else line.qty = qty
  }
  function remove(productId: number, color?: string) {
    lines.value = lines.value.filter((l) => !(l.productId === productId && l.color === color))
  }
  function qtyOf(productId: number) {
    return lines.value.filter((l) => l.productId === productId).reduce((s, l) => s + l.qty, 0)
  }
  function clear() {
    lines.value = []
    coupon.value = null
  }
  function applyCoupon(code: string) {
    if (code.trim().toUpperCase() === 'YALDA') {
      coupon.value = 'YALDA'
      return true
    }
    return false
  }

  return { lines, items, count, subtotal, listTotal, savings, coupon, couponDiscount, freeShippingLeft, add, setQty, remove, qtyOf, clear, applyCoupon }
}
