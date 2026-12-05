import { createShopStore } from '@templates/core'

/**
 * Demo storefront state (wishlist + cart), persisted per browser — see core's createShopStore.
 * The seed mirrors the design: some cards already liked / in the cart.
 */
export const { useShop, useCart } = createShopStore({
  key: 'template-1:shop',
  seed: { wishlist: ['p4', 'p2', 'p1'], cart: { p3: 1, p1: 1 } },
})

export { shippingFor, type CartLine } from '@templates/core'
