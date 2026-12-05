import { createShopStore } from '@templates/core'

/** Cart, wishlist and compare list for this template (see core's createShopStore). */
export const { useShop, useCart } = createShopStore({
  key: 'template-3:shop',
  seed: { cart: { 'p1|کرم': 1, 'p7|سبز یشمی': 1 }, wishlist: ['p3', 'p9', 'p27'], compare: ['p19', 'p20'] },
})

export { cartKey, shippingFor, type CartLine } from '@templates/core'
