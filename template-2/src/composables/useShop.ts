import { createShopStore } from '@templates/core'

/** Cart, wishlist and compare list for this template (see core's createShopStore). */
export const { useShop, useCart } = createShopStore({
  key: 'template-2:shop',
  seed: { cart: { 'p2|سفید یخی': 1, p20: 1 }, wishlist: ['p6', 'p13', 'p15'], compare: ['p1', 'p2'] },
})

export { cartKey, shippingFor, type CartLine } from '@templates/core'
