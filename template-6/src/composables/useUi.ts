import { useState } from '@templates/storefront'

export function useUi() {
  const cartOpen = useState('ui-cart-open', () => false)
  const menuOpen = useState('ui-menu-open', () => false)
  return { cartOpen, menuOpen }
}
