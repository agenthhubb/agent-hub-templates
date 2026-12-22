<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { SlidersHorizontal, LayoutGrid, List, X, ArrowDownWideNarrow, SearchX, ChevronDown } from 'lucide-vue-next'
import { PRICE_MAX, fa, filterProducts, getBrand, getCategory, sortOptions, useCart, useHead, type ShopFilters, type SortKey } from '@templates/storefront'
import BottomSheet from '@/components/BottomSheet.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import EmptyState from '@/components/EmptyState.vue'
import Price from '@/components/Price.vue'
import ProductCard from '@/components/ProductCard.vue'
import ShopFilterPanel from '@/components/ShopFilterPanel.vue'
import Stars from '@/components/Stars.vue'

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

// price inputs commit on change
const priceMin = ref(filters.value.min ?? 0)
const priceMax = ref(filters.value.max ?? PRICE_MAX)
watch(filters, (f) => {
  priceMin.value = f.min ?? 0
  priceMax.value = f.max ?? PRICE_MAX
})
const commitPrice = () => setQuery({ min: priceMin.value ? String(priceMin.value) : undefined, max: priceMax.value < PRICE_MAX ? String(priceMax.value) : undefined })

const results = computed(() => filterProducts(filters.value))
const perPage = 12
const page = computed(() => Number(route.query.page) || 1)
const pages = computed(() => Math.max(1, Math.ceil(results.value.length / perPage)))
const visible = computed(() => results.value.slice((page.value - 1) * perPage, page.value * perPage))

const view = ref<'grid' | 'list'>('grid')
const sheet = ref(false)
const sortSheet = ref(false)

const category = computed(() => (filters.value.category ? getCategory(filters.value.category) : undefined))
const heading = computed(() => (filters.value.q ? `نتایج جستجو برای «${filters.value.q}»` : category.value?.title ?? 'فروشگاه'))
const activeChips = computed(() => {
  const c: { label: string; clear: () => void }[] = []
  if (filters.value.q) c.push({ label: `جستجو: ${filters.value.q}`, clear: () => setQuery({ q: undefined }) })
  if (category.value) c.push({ label: category.value.title, clear: () => setQuery({ category: undefined }) })
  filters.value.brands?.forEach((b) => c.push({ label: getBrand(b)?.title ?? b, clear: () => toggleBrand(b) }))
  if (filters.value.min || filters.value.max) c.push({ label: 'محدوده قیمت', clear: () => setQuery({ min: undefined, max: undefined }) })
  if (filters.value.inStock) c.push({ label: 'فقط موجود', clear: () => setQuery({ stock: undefined }) })
  if (filters.value.discounted) c.push({ label: 'تخفیف‌دار', clear: () => setQuery({ discounted: undefined }) })
  return c
})
const clearAll = () => router.replace({ query: {} })

useHead(() => ({ title: `${heading.value} | تکانو` }))
</script>

<template>
  <div class="container-x">
    <Breadcrumbs :items="category ? [{ label: 'فروشگاه', to: '/shop' }, { label: category.title }] : [{ label: 'فروشگاه' }]" />

    <div class="mb-5 flex items-end justify-between">
      <div>
        <h1 class="text-2xl font-black">{{ heading }}</h1>
        <p class="mt-1 text-sm text-muted">{{ fa(results.length) }} کالا</p>
      </div>
    </div>

    <div class="grid gap-6 lg:grid-cols-[280px_1fr]">
      <!-- Filters -->
      <aside class="hidden lg:block">
        <div class="card sticky top-32 space-y-1 p-5">
          <div class="mb-3 flex items-center justify-between">
            <p class="flex items-center gap-2 font-extrabold"><SlidersHorizontal class="size-[18px] text-brand-500" /> فیلترها</p>
            <button v-if="activeChips.length" class="text-xs font-semibold text-brand-600" @click="clearAll">حذف همه</button>
          </div>
          <ShopFilterPanel
            :filters="filters"
            v-model:price-min="priceMin"
            v-model:price-max="priceMax"
            @category="(s) => setQuery({ category: s })"
            @brand="toggleBrand"
            @price="commitPrice"
            @stock="(v) => setQuery({ stock: v ? '1' : undefined })"
            @discounted="(v) => setQuery({ discounted: v ? '1' : undefined })"
          />
        </div>
      </aside>

      <div class="min-w-0">
        <!-- toolbar -->
        <div class="card mb-4 flex items-center gap-2 p-2">
          <button class="btn btn-ghost h-10 px-3 lg:hidden" @click="sheet = true"><SlidersHorizontal class="size-4" /> فیلتر <span v-if="activeChips.length" class="badge bg-brand-500 text-white">{{ fa(activeChips.length) }}</span></button>
          <button class="btn btn-ghost h-10 px-3 md:hidden" @click="sortSheet = true"><ArrowDownWideNarrow class="size-4" /> {{ sortOptions.find((s) => s.key === filters.sort)?.label }}</button>
          <div class="no-scrollbar hidden items-center gap-1 overflow-x-auto md:flex">
            <span class="flex items-center gap-1 px-2 text-xs text-muted"><ArrowDownWideNarrow class="size-4" /> مرتب‌سازی:</span>
            <button v-for="s in sortOptions" :key="s.key" class="rounded-xl px-3 py-2 text-[13px] transition" :class="filters.sort === s.key ? 'bg-brand-50 font-bold text-brand-600 dark:bg-brand-500/10' : 'text-muted hover:text-ink'" @click="setQuery({ sort: s.key })">{{ s.label }}</button>
          </div>
          <div class="ms-auto flex gap-1">
            <button class="grid size-10 place-items-center rounded-xl" :class="view === 'grid' ? 'bg-page text-brand-600' : 'text-muted'" aria-label="نمایش شبکه‌ای" @click="view = 'grid'"><LayoutGrid class="size-[18px]" /></button>
            <button class="grid size-10 place-items-center rounded-xl" :class="view === 'list' ? 'bg-page text-brand-600' : 'text-muted'" aria-label="نمایش لیستی" @click="view = 'list'"><List class="size-[18px]" /></button>
          </div>
        </div>

        <div v-if="activeChips.length" class="mb-4 flex flex-wrap gap-2">
          <button v-for="c in activeChips" :key="c.label" class="chip chip-active" @click="c.clear()">{{ c.label }} <X class="size-3.5" /></button>
        </div>

        <EmptyState v-if="!results.length" title="کالایی پیدا نشد" text="فیلترها را تغییر دهید یا عبارت دیگری را جستجو کنید.">
          <template #icon><SearchX /></template>
          <button class="btn btn-primary" @click="clearAll">حذف فیلترها</button>
        </EmptyState>

        <div v-else-if="view === 'grid'" class="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
          <ProductCard v-for="p in visible" :key="p.id" :product="p" />
        </div>
        <div v-else class="card divide-line p-2">
          <div v-for="p in visible" :key="p.id" class="flex gap-4 p-3">
            <RouterLink :to="`/product/${p.slug}`" class="shrink-0"><img :src="p.image" :alt="p.title" class="size-32 rounded-2xl bg-page object-cover md:size-40"></RouterLink>
            <div class="flex min-w-0 flex-1 flex-col">
              <p class="text-xs text-muted">{{ getBrand(p.brand)?.title }} · {{ getCategory(p.category)?.title }}</p>
              <RouterLink :to="`/product/${p.slug}`" class="mt-1 font-bold leading-7 hover:text-brand-600">{{ p.title }}</RouterLink>
              <div class="mt-1 flex items-center gap-2 text-xs text-muted"><Stars :value="p.rating" /> {{ fa(p.reviewCount) }} نظر</div>
              <ul class="mt-2 hidden flex-wrap gap-x-4 gap-y-1 text-xs text-muted md:flex">
                <li v-for="f in p.features.slice(0, 3)" :key="f[0]">• {{ f[0] }}: <span class="text-ink">{{ f[1] }}</span></li>
              </ul>
              <div class="mt-auto flex items-end justify-between pt-3">
                <button class="btn btn-primary h-10" @click="useCart().add(p.id)">افزودن به سبد</button>
                <Price :price="p.price" :old-price="p.oldPrice" />
              </div>
            </div>
          </div>
        </div>

        <nav v-if="pages > 1" class="mt-8 flex justify-center gap-1.5" aria-label="صفحه‌بندی">
          <RouterLink v-for="n in pages" :key="n" :to="{ query: { ...route.query, page: n } }" class="grid size-10 place-items-center rounded-xl text-sm font-bold" :class="n === page ? 'bg-brand-500 text-white' : 'bg-card border border-line'">{{ fa(n) }}</RouterLink>
        </nav>

        <!-- SEO copy -->
        <details class="card group mt-10 p-5 text-sm leading-7 text-muted">
          <summary class="flex cursor-pointer list-none items-center justify-between font-bold text-ink">خرید آنلاین {{ category?.title ?? 'کالای دیجیتال' }} از تکانو <ChevronDown class="size-4 transition group-open:rotate-180" /></summary>
          <p class="mt-3">در تکانو می‌توانید جدیدترین {{ category?.title ?? 'کالاهای دیجیتال' }} را با مقایسه قیمت، مشاهده نظرات خریداران و ضمانت اصالت کالا خریداری کنید. تمامی سفارش‌ها با بسته‌بندی ایمن و در سریع‌ترین زمان ممکن ارسال می‌شوند.</p>
        </details>
      </div>
    </div>

    <!-- mobile filter sheet -->
    <BottomSheet v-model="sheet" title="فیلترها">
      <ShopFilterPanel
        :filters="filters"
        v-model:price-min="priceMin"
        v-model:price-max="priceMax"
        @category="(s) => setQuery({ category: s })"
        @brand="toggleBrand"
        @price="commitPrice"
        @stock="(v) => setQuery({ stock: v ? '1' : undefined })"
        @discounted="(v) => setQuery({ discounted: v ? '1' : undefined })"
      />
      <template #footer>
        <button class="btn btn-ghost" @click="clearAll">حذف همه</button>
        <button class="btn btn-primary flex-1" @click="sheet = false">نمایش {{ fa(results.length) }} کالا</button>
      </template>
    </BottomSheet>
    <BottomSheet v-model="sortSheet" title="مرتب‌سازی">
      <button v-for="s in sortOptions" :key="s.key" class="flex w-full items-center justify-between rounded-xl px-3 py-3.5 text-sm" :class="filters.sort === s.key ? 'bg-brand-50 font-bold text-brand-600 dark:bg-brand-500/10' : ''" @click="setQuery({ sort: s.key }); sortSheet = false">{{ s.label }}</button>
    </BottomSheet>
  </div>
</template>
