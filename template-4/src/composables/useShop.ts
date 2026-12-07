import { createShopStore } from '@templates/core'

/** Cart, wishlist and compare list for this template (see core's createShopStore). */
export const { useShop, useCart } = createShopStore({
  key: 'template-4:shop',
  seed: { cart: { 'p1|مشکی': 1, 'p10|کرم': 1 }, wishlist: ['p4', 'p12', 'p20'], compare: ['p6', 'p20'] },
})

export { cartKey, shippingFor, type CartLine } from '@templates/core'
