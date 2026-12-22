import type { CatalogData, CollectionQuery, Post, Product } from './types'

/** Resolve a collection query against the catalog. `related` needs the current product. */
export function queryProducts(data: CatalogData, query: CollectionQuery, current?: Product | null): Product[] {
  const limit = query.limit ?? 12
  let list: Product[]
  switch (query.source) {
    case 'tag':
      list = data.products.filter((p) => p.tags?.includes(query.value ?? ''))
      break
    case 'category': {
      // a parent category also lists the products of its subcategories
      const ids = new Set([query.value, ...data.categories.filter((c) => c.parentId === query.value).map((c) => c.id)])
      list = data.products.filter((p) => ids.has(p.categoryId))
      break
    }
    case 'ids': {
      const ids = (query.value ?? '').split(',').map((s) => s.trim())
      list = ids.map((id) => data.products.find((p) => p.id === id)).filter((p): p is Product => !!p)
      break
    }
    case 'related':
      list = current
        ? [
            ...data.products.filter((p) => p.id !== current.id && p.categoryId === current.categoryId),
            ...data.products.filter((p) => p.id !== current.id && p.categoryId !== current.categoryId),
          ]
        : data.products
      break
    default:
      list = data.products
  }
  return list.slice(0, limit)
}

export function findProduct(data: CatalogData, slug: string | undefined): Product | null {
  if (!slug) return data.products[0] ?? null
  return data.products.find((p) => p.slug === slug) ?? null
}

export function discountPercent(product: Product): number {
  if (!product.compareAtPrice || product.compareAtPrice <= product.price) return 0
  return Math.round((1 - product.price / product.compareAtPrice) * 100)
}

/** Post addressed by slug (first post when there is none — handy in the builder). */
export function findPost(data: CatalogData, slug: string | undefined): Post | null {
  if (!slug) return data.posts[0] ?? null
  return data.posts.find((p) => p.slug === slug) ?? null
}
