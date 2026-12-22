import { useState } from '@templates/storefront'

export function useUi() {
  const searchOpen = useState('zig-search', () => false)
  const menuOpen = useState('zig-menu', () => false)
  const miniCart = useState('zig-mini-cart', () => false)
  return { searchOpen, menuOpen, miniCart }
}
