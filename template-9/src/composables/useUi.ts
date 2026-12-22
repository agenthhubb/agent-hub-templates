import { useState } from '@templates/storefront'

export function useUi() {
  return { cartOpen: useState('v-cart', () => false), menuOpen: useState('v-menu', () => false), cmdOpen: useState('v-cmd', () => false) }
}
