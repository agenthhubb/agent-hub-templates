import { useState } from '@templates/storefront'

export function useUi() {
  return { cartOpen: useState('p-cart', () => false), menuOpen: useState('p-menu', () => false) }
}
