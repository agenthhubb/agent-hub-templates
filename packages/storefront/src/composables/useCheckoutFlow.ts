import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { addresses, shippingMethods, paymentMethods } from '../data/catalog'
import { useCart } from './useCart'

// Demo checkout state: address, shipping, payment, totals and a fake order placement.
export function useCheckoutFlow(orderPrefix = 'OR') {
  const cart = useCart()
  const router = useRouter()
  const addressId = ref(addresses.find((a) => a.default)?.id ?? addresses[0]!.id)
  const shippingId = ref('standard')
  const paymentId = ref('online')
  const placing = ref(false)

  const address = computed(() => addresses.find((a) => a.id === addressId.value)!)
  const shipping = computed(() => shippingMethods.find((s) => s.id === shippingId.value)!)
  const payment = computed(() => paymentMethods.find((m) => m.id === paymentId.value)!)
  const shippingCost = computed(() => (cart.freeShippingLeft.value ? shipping.value.price : 0))
  const total = computed(() => cart.subtotal.value - cart.couponDiscount.value + shippingCost.value)

  onMounted(() => {
    if (!cart.items.value.length) router.push('/cart')
  })

  async function place() {
    placing.value = true
    await new Promise((r) => setTimeout(r, 900))
    const id = `${orderPrefix}-${Math.floor(10000 + Math.random() * 89999)}`
    const amount = total.value
    cart.clear()
    await router.push({ path: '/checkout/success', query: { id, amount } })
  }

  return { cart, addressId, shippingId, paymentId, address, shipping, payment, shippingCost, total, placing, place }
}
