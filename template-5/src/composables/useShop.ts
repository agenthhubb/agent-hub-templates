import { createShopStore } from '@templates/core'

/** Cart, wishlist and compare list for this template (see core's createShopStore). */
export const { useShop, useCart } = createShopStore({
  key: 'template-5:shop',
  seed: { cart: { p1: 1, 'p26|بژ ۱۰۳': 1 }, wishlist: ['p6', 'p14', 'p23'], compare: ['p1', 'p4'] },
})

export { cartKey, shippingFor, type CartLine } from '@templates/core'
