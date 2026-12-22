export function useUi() {
  return { cartOpen: useState('ui-cart', () => false), menuOpen: useState('ui-menu', () => false), quick: useState<number | null>('ui-quick', () => null) }
}
