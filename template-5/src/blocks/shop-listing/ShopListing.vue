<script setup lang="ts">
import { discountPercent, formatPrice, useCatalog } from '@templates/core'
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter, type LocationQueryRaw } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import PageNav from '@/components/ui/PageNav.vue'
import ProductCard from '@/components/ui/ProductCard.vue'
import TailButton from '@/components/ui/TailButton.vue'
import { searchProducts } from '@/composables/productSearch'
import { sortProducts, type SortKey } from '@/composables/sortProducts'
import type { ShopListingProps } from '.'

const props = defineProps<ShopListingProps>()
const route = useRoute()
const router = useRouter()
const catalog = useCatalog()
const drawer = ref(false)
const root = ref<HTMLElement | null>(null)

const sorts: Array<{ value: SortKey; label: string }> = [
  { value: 'sold', label: 'پرفروش‌ترین' },
  { value: 'newest', label: 'جدیدترین' },
  { value: 'cheap', label: 'ارزان‌ترین' },
  { value: 'expensive', label: 'گران‌ترین' },
  { value: 'discount', label: 'بیشترین تخفیف' },
]

/* ── state from the URL ───────────────────────────────────────── */
const str = (v: unknown) => (typeof v === 'string' ? v : '')
const categorySlug = computed(() => str(route.params.category))
const category = computed(() => catalog.value.categories.find((c) => c.slug === categorySlug.value))
const q = computed(() => str(route.query.q).trim())
const brandSel = computed(() => str(route.query.brand).split(',').filter(Boolean))
const sort = computed<SortKey>(() => (sorts.some((s) => s.value === route.query.sort) ? (route.query.sort as SortKey) : 'sold'))
const price = computed(() => str(route.query.price))
const inStock = computed(() => route.query.stock === '1')
const onlyOff = computed(() => route.query.off === '1')
/* `?tag=` narrows to a merchandising tag, e.g. the home page's stock panel (`stock`) */
const tag = computed(() => str(route.query.tag).trim())
const tagLabels: Record<string, string> = { new: 'جدیدترین‌ها', offer: 'تخفیف‌دار', bestseller: 'پرفروش‌ها', popular: 'محبوب‌ترین‌ها' }
const page = computed({
  get: () => Math.max(1, Number.parseInt(str(route.query.page)) || 1),
  set: (p: number) => update({ page: p > 1 ? String(p) : undefined }, false),
})
const qInput = ref(q.value)
watch(q, (v) => (qInput.value = v))

function update(patch: LocationQueryRaw, resetPage = true) {
  const query: LocationQueryRaw = { ...route.query, ...patch }
  if (resetPage) delete query.page
  for (const k of Object.keys(query)) if (query[k] === undefined || query[k] === '') delete query[k]
  router.replace({ path: route.path, query })
}
const toggleBrand = (slug: string) => {
  const set = new Set(brandSel.value)
  if (set.has(slug)) set.delete(slug)
  else set.add(slug)
  update({ brand: [...set].join(',') || undefined })
}
const clearAll = () => router.replace({ path: '/shop' })

/* ── filtering ────────────────────────────────────────────────── */
const range = computed(() => props.priceRanges.find((r) => `${r.min}-${r.max}` === price.value))
const brandOf = (id?: string) => catalog.value.brands.find((b) => b.id === id)
const brandSlug = (id?: string) => brandOf(id)?.slug ?? id ?? ''

/* a parent category lists its subcategories' products too */
const parents = computed(() => catalog.value.categories.filter((c) => !c.parentId))
const childrenOf = (id: string) => catalog.value.categories.filter((c) => c.parentId === id)
const idsOf = (id: string) => new Set([id, ...childrenOf(id).map((c) => c.id)])
const countIn = (id: string) => {
  const ids = idsOf(id)
  return catalog.value.products.filter((p) => ids.has(p.categoryId)).length
}
const openParent = computed(() => category.value?.parentId ?? category.value?.id)
const categoryIds = computed(() => (category.value ? idsOf(category.value.id) : null))
const inCategory = computed(() => catalog.value.products.filter((p) => (!categoryIds.value || categoryIds.value.has(p.categoryId)) && (!tag.value || p.tags?.includes(tag.value))))
const matches = computed(() => new Set(searchProducts(catalog.value, q.value).map((p) => p.id)))
const filtered = computed(() =>
  inCategory.value.filter((p) => {
    if (q.value && !matches.value.has(p.id)) return false
    if (brandSel.value.length && !brandSel.value.includes(brandSlug(p.brandId))) return false
    if (range.value && (p.price < range.value.min || (range.value.max > 0 && p.price > range.value.max))) return false
    if (inStock.value && !p.inStock) return false
    if (onlyOff.value && !discountPercent(p)) return false
    return true
  }),
)
const sorted = computed(() => sortProducts(filtered.value, sort.value))
const pages = computed(() => Math.max(1, Math.ceil(sorted.value.length / props.pageSize)))
const visible = computed(() => sorted.value.slice((page.value - 1) * props.pageSize, page.value * props.pageSize))
const brandCounts = computed(() => {
  const m = new Map<string, number>()
  for (const p of inCategory.value) m.set(brandSlug(p.brandId), (m.get(brandSlug(p.brandId)) ?? 0) + 1)
  return m
})
const brands = computed(() => catalog.value.brands.filter((b) => brandCounts.value.get(b.slug ?? b.id)))

const chips = computed(() => {
  const list: Array<{ label: string; clear: () => void }> = []
  if (q.value) list.push({ label: `جستجو: ${q.value}`, clear: () => update({ q: undefined }) })
  if (tag.value) list.push({ label: tagLabels[tag.value] ?? tag.value, clear: () => update({ tag: undefined }) })
  for (const slug of brandSel.value) {
    const b = catalog.value.brands.find((x) => (x.slug ?? x.id) === slug)
    list.push({ label: b?.name ?? slug, clear: () => toggleBrand(slug) })
  }
  if (range.value) list.push({ label: range.value.label, clear: () => update({ price: undefined }) })
  if (inStock.value) list.push({ label: 'فقط موجود', clear: () => update({ stock: undefined }) })
  if (onlyOff.value) list.push({ label: 'تخفیف‌دار', clear: () => update({ off: undefined }) })
  return list
})

watch(pages, (n) => {
  if (page.value > n) page.value = 1
})
watch(page, () => {
  if ((root.value?.getBoundingClientRect().top ?? 0) < 0) root.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
})
watch(() => route.fullPath, () => (drawer.value = false))
watch(drawer, (open) => (document.documentElement.style.overflow = open ? 'hidden' : ''))
</script>

<template>
  <section ref="root" class="page-container scroll-mt-6">
    <div class="grid items-start gap-6 lg:grid-cols-[270px_minmax(0,1fr)] xl:grid-cols-[290px_minmax(0,1fr)] xl:gap-8">
      <!-- filters -->
      <div
        class="fixed inset-0 z-50 bg-ink/40 transition-opacity lg:static lg:z-auto lg:bg-transparent lg:opacity-100"
        :class="drawer ? 'opacity-100' : 'pointer-events-none opacity-0 lg:pointer-events-auto'"
        @click.self="drawer = false"
      >
        <aside
          class="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-[28px] bg-surface p-5 transition-transform duration-300 lg:sticky lg:top-6 lg:bottom-auto lg:max-h-none lg:translate-y-0 lg:rounded-card lg:bg-mist lg:p-5 lg:ring-1 lg:ring-line"
          :class="drawer ? 'translate-y-0' : 'translate-y-full'"
          aria-label="فیلترها"
        >
          <div class="flex items-center justify-between">
            <p class="flex items-center gap-2 text-[16px] font-black text-heading"><AppIcon name="filter" :size="20" class="text-primary" /> فیلترها</p>
            <button v-if="chips.length" type="button" class="text-[12px] font-bold text-primary hover:underline" @click="clearAll">حذف همه</button>
            <button type="button" class="grid size-9 place-items-center rounded-full bg-mist lg:hidden" aria-label="بستن فیلترها" @click="drawer = false"><AppIcon name="close" :size="18" /></button>
          </div>

          <form role="search" class="mt-5" @submit.prevent="update({ q: qInput.trim() || undefined })">
            <label class="flex h-11 items-center gap-2 rounded-full bg-mist px-4 ring-1 ring-line focus-within:ring-2 focus-within:ring-primary">
              <AppIcon name="search" :size="18" class="shrink-0 text-ink-muted" />
              <input v-model="qInput" type="search" class="h-full min-w-0 flex-1 bg-transparent text-[13px] outline-none" placeholder="جستجو در نتایج" aria-label="جستجو در نتایج" />
            </label>
          </form>

          <fieldset class="mt-6">
            <legend class="text-[14px] font-black text-heading">دسته‌بندی</legend>
            <ul class="mt-3 space-y-1 text-[13px]">
              <li>
                <RouterLink :to="{ path: '/shop', query: { ...route.query, page: undefined } }" class="flex h-9 items-center justify-between rounded-full px-3 transition" :class="!category ? 'bg-mint font-bold text-badge' : 'hover:bg-mist'">
                  همهٔ محصولات <span class="text-[11px] text-ink-muted">{{ formatPrice(catalog.products.length) }}</span>
                </RouterLink>
              </li>
              <li v-for="c in parents" :key="c.id">
                <RouterLink :to="{ path: `/shop/${c.slug}`, query: { ...route.query, page: undefined, brand: undefined } }" class="flex h-9 items-center justify-between rounded-full px-3 transition" :class="category?.id === c.id ? 'bg-mint font-bold text-badge' : openParent === c.id ? 'font-bold text-heading hover:bg-mist' : 'hover:bg-mist'">
                  {{ c.title }} <span class="text-[11px] text-ink-muted">{{ formatPrice(countIn(c.id)) }}</span>
                </RouterLink>
                <ul v-if="openParent === c.id && childrenOf(c.id).length" class="ms-3 mt-1 space-y-0.5 border-s-2 border-mint ps-2">
                  <li v-for="sub in childrenOf(c.id)" :key="sub.id">
                    <RouterLink :to="{ path: `/shop/${sub.slug}`, query: { ...route.query, page: undefined, brand: undefined } }" class="flex h-8 items-center justify-between rounded-full px-3 text-[12.5px] transition" :class="category?.id === sub.id ? 'bg-mint font-bold text-badge' : 'text-ink/75 hover:bg-mist'">
                      {{ sub.title }} <span class="text-[11px] text-ink-muted">{{ formatPrice(countIn(sub.id)) }}</span>
                    </RouterLink>
                  </li>
                </ul>
              </li>
            </ul>
          </fieldset>

          <fieldset v-if="brands.length" class="mt-6">
            <legend class="text-[14px] font-black text-heading">برند</legend>
            <div class="mt-3 space-y-2">
              <label v-for="b in brands" :key="b.id" class="flex cursor-pointer items-center gap-3 text-[13px]">
                <input type="checkbox" class="size-[18px] accent-[var(--color-primary)]" :checked="brandSel.includes(b.slug ?? b.id)" @change="toggleBrand(b.slug ?? b.id)" />
                <span class="flex-1">{{ b.name }}</span>
                <span class="text-[11px] text-ink-muted">{{ formatPrice(brandCounts.get(b.slug ?? b.id) ?? 0) }}</span>
              </label>
            </div>
          </fieldset>

          <fieldset class="mt-6">
            <legend class="text-[14px] font-black text-heading">قیمت</legend>
            <div class="mt-3 space-y-2">
              <label v-for="r in priceRanges" :key="r.label" class="flex cursor-pointer items-center gap-3 text-[13px]">
                <input type="radio" name="shop-price" class="size-[18px] accent-[var(--color-primary)]" :checked="price === `${r.min}-${r.max}`" @change="update({ price: `${r.min}-${r.max}` })" />
                {{ r.label }}
              </label>
              <button v-if="price" type="button" class="text-[12px] font-bold text-primary hover:underline" @click="update({ price: undefined })">همهٔ قیمت‌ها</button>
            </div>
          </fieldset>

          <div class="mt-6 space-y-3 border-t border-line pt-5">
            <label class="flex cursor-pointer items-center justify-between text-[13px] font-medium">
              فقط محصولات موجود
              <input type="checkbox" role="switch" class="peer sr-only" :checked="inStock" @change="update({ stock: inStock ? undefined : '1' })" />
              <span class="relative h-6 w-11 rounded-full bg-mist-strong transition peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-accent after:absolute after:top-1 after:right-1 after:size-4 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:-translate-x-5" aria-hidden="true" />
            </label>
            <label class="flex cursor-pointer items-center justify-between text-[13px] font-medium">
              فقط محصولات تخفیف‌دار
              <input type="checkbox" role="switch" class="peer sr-only" :checked="onlyOff" @change="update({ off: onlyOff ? undefined : '1' })" />
              <span class="relative h-6 w-11 rounded-full bg-mist-strong transition peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-accent after:absolute after:top-1 after:right-1 after:size-4 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:-translate-x-5" aria-hidden="true" />
            </label>
          </div>
          <button type="button" class="mt-6 h-12 w-full rounded-full bg-primary text-[14px] font-bold text-on-primary shadow-glow lg:hidden" @click="drawer = false">
            نمایش {{ formatPrice(sorted.length) }} محصول
          </button>
        </aside>
      </div>

      <!-- results -->
      <div class="min-w-0">
        <div class="flex flex-wrap items-center gap-3 rounded-full bg-mist p-1.5 ring-1 ring-line md:p-2">
          <button type="button" class="flex h-10 items-center gap-2 rounded-full bg-surface px-4 text-[13px] font-bold shadow-soft lg:hidden" @click="drawer = true">
            <AppIcon name="filter" :size="18" /> فیلترها
            <span v-if="chips.length" class="grid size-5 place-items-center rounded-full bg-primary text-[11px] text-on-primary">{{ formatPrice(chips.length) }}</span>
          </button>
          <span class="hidden items-center gap-1.5 ps-3 text-[13px] font-bold text-heading md:flex"><AppIcon name="sort" :size="18" class="text-primary" /> مرتب‌سازی:</span>
          <div class="hidden flex-wrap gap-1 md:flex" role="group" aria-label="مرتب‌سازی">
            <button
              v-for="s in sorts"
              :key="s.value"
              type="button"
              class="h-9 rounded-full px-4 text-[13px] transition"
              :class="sort === s.value ? 'bg-primary font-bold text-on-primary shadow-glow' : 'text-ink/70 hover:bg-surface hover:text-heading'"
              :aria-pressed="sort === s.value"
              @click="update({ sort: s.value === 'sold' ? undefined : s.value })"
            >
              {{ s.label }}
            </button>
          </div>
          <label class="md:hidden">
            <span class="sr-only">مرتب‌سازی</span>
            <select class="h-10 rounded-full bg-surface px-3 text-[13px] shadow-soft outline-none" :value="sort" @change="update({ sort: ($event.target as HTMLSelectElement).value === 'sold' ? undefined : ($event.target as HTMLSelectElement).value })">
              <option v-for="s in sorts" :key="s.value" :value="s.value">{{ s.label }}</option>
            </select>
          </label>
          <p class="ms-auto pe-3 text-[12px] text-ink-muted md:text-[13px]" aria-live="polite">{{ formatPrice(sorted.length) }} محصول</p>
        </div>

        <ul v-if="chips.length" class="mt-4 flex flex-wrap gap-2">
          <li v-for="c in chips" :key="c.label">
            <button type="button" class="flex h-8 items-center gap-1.5 rounded-full bg-mint px-3 text-[12px] font-semibold text-badge transition hover:bg-primary hover:text-on-primary" :aria-label="`حذف فیلتر ${c.label}`" @click="c.clear()">
              {{ c.label }} <AppIcon name="close" :size="14" />
            </button>
          </li>
        </ul>

        <template v-if="visible.length">
          <ul class="mt-5 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-5 md:grid-cols-3 xl:gap-6">
            <li v-for="p in visible" :key="p.id"><ProductCard :product="p" elevated /></li>
          </ul>
          <PageNav v-model="page" :pages="pages" class="mt-10" />
        </template>
        <EmptyState v-else icon="search" :title="emptyTitle" :text="emptyText" class="mt-5" />
        <div v-if="!visible.length && chips.length" class="mt-4 text-center">
          <TailButton label="حذف همهٔ فیلترها" @click="clearAll" />
        </div>
      </div>
    </div>
  </section>
</template>
