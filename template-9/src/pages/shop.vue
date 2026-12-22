<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { SlidersHorizontal, X, LayoutGrid, List } from 'lucide-vue-next'
import { fa, sortOptions, useHead, useShopQuery, useState } from '@templates/storefront'
import VCard from '@/components/VCard.vue'
import VCrumbs from '@/components/VCrumbs.vue'
import VDrawer from '@/components/VDrawer.vue'
import VEmpty from '@/components/VEmpty.vue'
import VRow from '@/components/VRow.vue'
import VShopFilters from '@/components/VShopFilters.vue'

const { filters, setQuery, toggleBrand, clear, results, heading, chips } = useShopQuery()
useHead({ title: () => `${heading.value} | ولت` })
const view = useState<'grid' | 'list'>('v-view', () => 'grid')
const drawer = ref(false)
const page = ref(1)
const per = 12
watch(results, () => (page.value = 1))
const pages = computed(() => Math.max(1, Math.ceil(results.value.length / per)))
const visible = computed(() => results.value.slice((page.value - 1) * per, page.value * per))
function goto(n: number) {
  page.value = n
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
const bandOn = (b: { min?: number; max?: number }) => filters.value.min === b.min && filters.value.max === b.max
const setBand = (b: { min?: number; max?: number }) => (bandOn(b) ? setQuery({ min: undefined, max: undefined }) : setQuery({ min: b.min ? String(b.min) : undefined, max: b.max ? String(b.max) : undefined }))
</script>

<template>
  <div class="shell">
    <VCrumbs :items="[{ label: 'shop', to: filters.category || filters.q ? '/shop' : undefined }, ...(filters.category || filters.q ? [{ label: heading }] : [])]" />
    <div class="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div><p class="kicker">// query.results</p><h1 class="mt-1 text-3xl font-black">{{ heading }}</h1></div>
      <p class="mono text-xs text-dim">{{ results.length }} RESULTS</p>
    </div>
    <div class="grid gap-5 lg:grid-cols-[260px_1fr]">
      <aside class="hidden lg:block">
        <div class="panel sticky top-36 space-y-1 p-4">
          <VShopFilters :filters="filters" @set="setQuery" @brand="toggleBrand" @band="setBand" />
        </div>
      </aside>
      <section class="min-w-0">
        <div class="panel mb-3 flex flex-wrap items-center gap-2 p-2">
          <button class="v-btn v-btn-line h-9 lg:hidden" @click="drawer = true"><SlidersHorizontal class="size-4" />فیلتر</button>
          <div class="no-scrollbar flex min-w-0 flex-1 gap-1.5 overflow-x-auto">
            <button v-for="s in sortOptions" :key="s.key" class="v-chip shrink-0" :class="filters.sort === s.key && 'v-chip-on'" @click="setQuery({ sort: s.key })">{{ s.label }}</button>
          </div>
          <div class="flex rounded-lg border border-edge p-0.5">
            <button class="grid size-8 place-items-center rounded-md" :class="view === 'grid' && 'bg-volt text-white'" aria-label="نمای شبکه" @click="view = 'grid'"><LayoutGrid class="size-4" /></button>
            <button class="grid size-8 place-items-center rounded-md" :class="view === 'list' && 'bg-volt text-white'" aria-label="نمای لیست" @click="view = 'list'"><List class="size-4" /></button>
          </div>
        </div>
        <div v-if="chips.length" class="mb-3 flex flex-wrap items-center gap-1.5">
          <button v-for="c in chips" :key="c.label" class="v-chip v-chip-on" @click="c.clear()">{{ c.label }}<X class="size-3" /></button>
          <button class="mono px-2 text-[11px] text-hot" @click="clear">RESET</button>
        </div>
        <template v-if="results.length">
          <div v-if="view === 'grid'" class="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-4"><VCard v-for="p in visible" :key="p.id" :product="p" /></div>
          <div v-else class="space-y-2"><VRow v-for="p in visible" :key="p.id" :product="p" /></div>
          <nav v-if="pages > 1" class="mono mt-8 flex justify-center gap-1" aria-label="صفحه‌بندی">
            <button v-for="n in pages" :key="n" class="grid size-10 place-items-center rounded-lg border text-sm font-bold" :class="n === page ? 'border-volt bg-volt text-white' : 'border-edge bg-panel hover:border-volt'" @click="goto(n)">{{ n }}</button>
          </nav>
        </template>
        <VEmpty v-else code="0 RESULTS" title="کالایی با این فیلترها پیدا نشد" text="فیلترها را تغییر بده یا همه را پاک کن."><button class="v-btn v-btn-volt" @click="clear">پاک کردن فیلترها</button></VEmpty>
      </section>
    </div>
    <VDrawer v-model="drawer" title="فیلترها">
      <VShopFilters :filters="filters" @set="setQuery" @brand="toggleBrand" @band="setBand" />
      <template #footer><button class="v-btn v-btn-line" @click="clear">ریست</button><button class="v-btn v-btn-volt flex-1" @click="drawer = false">نمایش {{ fa(results.length) }} کالا</button></template>
    </VDrawer>
  </div>
</template>
