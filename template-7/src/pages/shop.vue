<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { SlidersHorizontal, ChevronDown, X, Check, Grid2x2, Grid3x3, Rows3 } from 'lucide-vue-next'
import { brands, categories, fa, filterProducts, getCategory, sortOptions, useHead, type ShopFilters, type SortKey } from '@templates/storefront'
import ZCard from '@/components/ZCard.vue'
import ZCrumbs from '@/components/ZCrumbs.vue'
import ZEmpty from '@/components/ZEmpty.vue'
import ZSheet from '@/components/ZSheet.vue'
import ZSwitch from '@/components/ZSwitch.vue'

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
  router.replace({ query: q })
}
const toggleBrand = (s: string) => {
  const cur = filters.value.brands ?? []
  setQuery({ brand: cur.includes(s) ? cur.filter((b) => b !== s) : [...cur, s] })
}
const results = computed(() => filterProducts(filters.value))
const shown = ref(8)
watch(filters, () => (shown.value = 8))
const visible = computed(() => results.value.slice(0, shown.value))

const pop = ref<string | null>(null)
const drawer = ref(false)
const cols = ref<2 | 3 | 4>(4)
const priceBands = [
  { label: 'زیر ۵ میلیون', max: 5_000_000 },
  { label: '۵ تا ۲۰ میلیون', min: 5_000_000, max: 20_000_000 },
  { label: '۲۰ تا ۶۰ میلیون', min: 20_000_000, max: 60_000_000 },
  { label: 'بالای ۶۰ میلیون', min: 60_000_000 },
]
const bandActive = (b: (typeof priceBands)[number]) => filters.value.min === b.min && filters.value.max === b.max
const setBand = (b: (typeof priceBands)[number]) =>
  bandActive(b) ? setQuery({ min: undefined, max: undefined }) : setQuery({ min: b.min ? String(b.min) : undefined, max: b.max ? String(b.max) : undefined })

const category = computed(() => (filters.value.category ? getCategory(filters.value.category) : undefined))
const heading = computed(() => (filters.value.q ? `«${filters.value.q}»` : category.value?.title ?? 'همه کالاها'))
const activeCount = computed(() => (filters.value.brands?.length ?? 0) + (filters.value.min || filters.value.max ? 1 : 0) + (filters.value.inStock ? 1 : 0) + (filters.value.discounted ? 1 : 0))
const clear = () => router.replace({ query: filters.value.category ? { category: filters.value.category } : {} })
onMounted(() => {
  const close = (e: MouseEvent) => !(e.target as HTMLElement).closest('[data-pop]') && (pop.value = null)
  document.addEventListener('click', close)
  onBeforeUnmount(() => document.removeEventListener('click', close))
})
useHead(() => ({ title: `${heading.value} | زیگ` }))
</script>

<template>
  <div class="wrap">
    <ZCrumbs :items="[{ label: 'فروشگاه', to: '/shop' }, ...(category ? [{ label: category.title }] : [])]" />

    <header class="flex flex-wrap items-end justify-between gap-4 pb-8">
      <div>
        <p class="eyebrow">{{ filters.q ? 'نتایج جستجو' : category?.en ?? 'Shop all' }}</p>
        <h1 class="mt-2 text-4xl font-black tracking-tight md:text-6xl">{{ heading }}</h1>
      </div>
      <p class="text-sm font-bold text-muted">{{ fa(results.length) }} کالا</p>
    </header>

    <!-- category pills -->
    <div class="no-scrollbar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:px-0">
      <button class="z-pill" :class="!filters.category && 'z-pill-on'" @click="setQuery({ category: undefined })">همه</button>
      <button v-for="c in categories" :key="c.slug" class="z-pill" :class="filters.category === c.slug && 'z-pill-on'" @click="setQuery({ category: c.slug })">{{ c.title }}</button>
    </div>

    <!-- filter bar -->
    <div class="sticky top-[68px] z-30 -mx-4 mb-6 flex items-center gap-2 border-y border-line bg-page/90 px-4 py-3 backdrop-blur md:mx-0 md:rounded-full md:border md:px-3">
      <button class="z-pill" @click="drawer = true"><SlidersHorizontal class="size-4" /> فیلترها <span v-if="activeCount" class="grid size-5 place-items-center rounded-full bg-lime text-[10px] font-black text-[#121212]">{{ fa(activeCount) }}</span></button>

      <div class="relative hidden md:block" data-pop>
        <button class="z-pill" :class="{ 'z-pill-on': filters.brands?.length }" @click="pop = pop === 'brand' ? null : 'brand'">برند <ChevronDown class="size-3.5" /></button>
        <Transition name="pop">
          <div v-if="pop === 'brand'" class="z-panel absolute right-0 top-full mt-2 w-64 border border-line p-2 shadow-xl">
            <button v-for="b in brands" :key="b.slug" class="flex w-full items-center gap-3 rounded-xl p-2.5 text-sm font-semibold hover:bg-soft" @click="toggleBrand(b.slug)">
              <span class="grid size-5 place-items-center rounded-md border-[1.5px]" :class="filters.brands?.includes(b.slug) ? 'border-ink bg-ink text-page' : 'border-line'"><Check v-if="filters.brands?.includes(b.slug)" class="size-3.5" stroke-width="3" /></span>
              {{ b.title }} <span class="ms-auto text-xs text-muted" dir="ltr">{{ b.en }}</span>
            </button>
          </div>
        </Transition>
      </div>
      <div class="relative hidden md:block" data-pop>
        <button class="z-pill" :class="{ 'z-pill-on': filters.min || filters.max }" @click="pop = pop === 'price' ? null : 'price'">قیمت <ChevronDown class="size-3.5" /></button>
        <Transition name="pop">
          <div v-if="pop === 'price'" class="z-panel absolute right-0 top-full mt-2 w-56 border border-line p-2 shadow-xl">
            <button v-for="b in priceBands" :key="b.label" class="flex w-full items-center justify-between rounded-xl p-2.5 text-sm font-semibold hover:bg-soft" @click="setBand(b)">{{ b.label }} <Check v-if="bandActive(b)" class="size-4" /></button>
          </div>
        </Transition>
      </div>
      <button class="z-pill hidden md:inline-flex" :class="filters.discounted && 'z-pill-on'" @click="setQuery({ discounted: filters.discounted ? undefined : '1' })">تخفیف‌دار</button>
      <button class="z-pill hidden md:inline-flex" :class="filters.inStock && 'z-pill-on'" @click="setQuery({ stock: filters.inStock ? undefined : '1' })">موجود</button>
      <button v-if="activeCount" class="hidden text-xs font-bold text-muted underline underline-offset-4 md:block" @click="clear">پاک کردن</button>

      <div class="ms-auto flex items-center gap-2">
        <label class="sr-only" for="sort">مرتب‌سازی</label>
        <select id="sort" class="h-9 cursor-pointer rounded-full border-[1.5px] border-line bg-transparent px-3 text-xs font-bold outline-none" :value="filters.sort" @change="setQuery({ sort: ($event.target as HTMLSelectElement).value })">
          <option v-for="s in sortOptions" :key="s.key" :value="s.key">{{ s.label }}</option>
        </select>
        <div class="hidden gap-0.5 rounded-full bg-soft p-0.5 lg:flex">
          <button v-for="c in ([2, 3, 4] as const)" :key="c" class="grid size-8 place-items-center rounded-full" :class="cols === c && 'bg-card shadow-sm'" :aria-label="`${c} ستون`" @click="cols = c">
            <Rows3 v-if="c === 2" class="size-4" /><Grid3x3 v-else-if="c === 3" class="size-4" /><Grid2x2 v-else class="size-4" />
          </button>
        </div>
      </div>
    </div>

    <ZEmpty v-if="!results.length" title="چیزی پیدا نکردیم" text="فیلترها را کمتر کنید یا عبارت دیگری جستجو کنید." mark="؟">
      <button class="z-btn z-btn-ink" @click="router.replace({ query: {} })">حذف همه فیلترها</button>
    </ZEmpty>
    <template v-else>
      <div class="grid grid-cols-2 gap-x-3 gap-y-10" :class="{ 'lg:grid-cols-2': cols === 2, 'md:grid-cols-3': cols >= 3, 'lg:grid-cols-4': cols === 4 }">
        <ZCard v-for="p in visible" :key="p.id" :product="p" />
      </div>
      <div class="mt-14 flex flex-col items-center gap-4">
        <p class="text-xs font-bold text-muted">{{ fa(visible.length) }} از {{ fa(results.length) }} کالا</p>
        <div class="h-1 w-48 overflow-hidden rounded-full bg-soft"><div class="h-full bg-ink" :style="{ width: (visible.length / results.length) * 100 + '%' }" /></div>
        <button v-if="visible.length < results.length" class="z-btn z-btn-line" @click="shown += 8">نمایش بیشتر</button>
      </div>
    </template>

    <ZSheet v-model="drawer" title="فیلترها" side="right">
      <p class="eyebrow mb-3 mt-2">برند</p>
      <div class="flex flex-wrap gap-2">
        <button v-for="b in brands" :key="b.slug" class="z-pill" :class="filters.brands?.includes(b.slug) && 'z-pill-on'" @click="toggleBrand(b.slug)">{{ b.title }}</button>
      </div>
      <p class="eyebrow mb-3 mt-8">قیمت</p>
      <div class="flex flex-wrap gap-2">
        <button v-for="b in priceBands" :key="b.label" class="z-pill" :class="bandActive(b) && 'z-pill-on'" @click="setBand(b)">{{ b.label }}</button>
      </div>
      <div class="rule mt-8 border-t border-line">
        <ZSwitch :model-value="!!filters.discounted" label="فقط تخفیف‌دار" @update:model-value="(v) => setQuery({ discounted: v ? '1' : undefined })" />
        <ZSwitch :model-value="!!filters.inStock" label="فقط موجود" @update:model-value="(v) => setQuery({ stock: v ? '1' : undefined })" />
      </div>
      <template #footer>
        <button class="z-btn z-btn-soft" @click="clear"><X class="size-4" /> پاک کردن</button>
        <button class="z-btn z-btn-ink flex-1" @click="drawer = false">نمایش {{ fa(results.length) }} کالا</button>
      </template>
    </ZSheet>
  </div>
</template>
