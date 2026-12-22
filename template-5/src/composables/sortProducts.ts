import { discountPercent, type Product } from '@templates/core'

export type SortKey = 'default' | 'sold' | 'newest' | 'cheap' | 'expensive' | 'discount'

/** Sorted copy; sold-out products always go last. */
export function sortProducts(list: Product[], sort: SortKey): Product[] {
  const out = [...list]
  switch (sort) {
    case 'sold':
      out.sort((a, b) => (b.sold ?? 0) - (a.sold ?? 0))
      break
    case 'newest':
      out.sort((a, b) => (b.addedAt ?? '').localeCompare(a.addedAt ?? ''))
      break
    case 'cheap':
      out.sort((a, b) => a.price - b.price)
      break
    case 'expensive':
      out.sort((a, b) => b.price - a.price)
      break
    case 'discount':
      out.sort((a, b) => discountPercent(b) - discountPercent(a))
      break
  }
  return out.sort((a, b) => Number(b.inStock) - Number(a.inStock))
}
