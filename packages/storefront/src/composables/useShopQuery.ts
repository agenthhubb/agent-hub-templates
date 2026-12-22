import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getCategory, getBrand, filterProducts, type SortKey, type ShopFilters } from '../data/catalog'

// URL-query driven shop state shared by the storefront UIs.
export function useShopQuery() {
  const route = useRoute()
  const router = useRouter()
  const toArr = (v: unknown) => (Array.isArray(v) ? v : v ? [v] : []).map(String).filter(Boolean)

  const filters = computed<ShopFilters>(() => ({
    q: (route.query.q as string) || undefined,
    category: (route.query.category as string) || undefined,
    brands: toArr(route.query.brand),
    min: Number(route.query.min) || undefined,
    max: Number(route.query.max) || undefined,
    inStock: route.query.stock === '1',
    discounted: route.query.discounted === '1',
    sort: (route.query.sort as SortKey) || 'newest',
  }))

  function setQuery(patch: Record<string, string | string[] | undefined>) {
    const q: Record<string, any> = { ...route.query, ...patch }
    Object.keys(q).forEach((k) => (q[k] === undefined || q[k] === '' || (Array.isArray(q[k]) && !q[k].length)) && delete q[k])
    delete q.page
    router.replace({ query: q })
  }
  function toggleBrand(slug: string) {
    const cur = filters.value.brands ?? []
    setQuery({ brand: cur.includes(slug) ? cur.filter((b) => b !== slug) : [...cur, slug] })
  }
  const clear = () => router.replace({ query: {} })

  const results = computed(() => filterProducts(filters.value))
  const category = computed(() => (filters.value.category ? getCategory(filters.value.category) : undefined))
  const heading = computed(() => (filters.value.q ? `«${filters.value.q}»` : category.value?.title ?? 'همه کالاها'))

  const chips = computed(() => {
    const c: { label: string; clear: () => void }[] = []
    const f = filters.value
    if (f.q) c.push({ label: `جستجو: ${f.q}`, clear: () => setQuery({ q: undefined }) })
    if (category.value) c.push({ label: category.value.title, clear: () => setQuery({ category: undefined }) })
    f.brands?.forEach((b) => c.push({ label: getBrand(b)?.title ?? b, clear: () => toggleBrand(b) }))
    if (f.min || f.max) c.push({ label: 'محدوده قیمت', clear: () => setQuery({ min: undefined, max: undefined }) })
    if (f.inStock) c.push({ label: 'موجود', clear: () => setQuery({ stock: undefined }) })
    if (f.discounted) c.push({ label: 'تخفیف‌دار', clear: () => setQuery({ discounted: undefined }) })
    return c
  })

  return { filters, setQuery, toggleBrand, clear, results, category, heading, chips }
}

export const priceBands = [
  { label: 'زیر ۵ میلیون', max: 5_000_000 },
  { label: '۵ تا ۲۰ میلیون', min: 5_000_000, max: 20_000_000 },
  { label: '۲۰ تا ۶۰ میلیون', min: 20_000_000, max: 60_000_000 },
  { label: 'بالای ۶۰ میلیون', min: 60_000_000 },
] as { label: string; min?: number; max?: number }[]
