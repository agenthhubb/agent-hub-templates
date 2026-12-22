<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { SlidersHorizontal, ArrowDownUp, LayoutGrid, List, X, Star, Plus } from 'lucide-vue-next'
import { categories, fa, getBrand, sortOptions, toman, useCart, useHead, useShopQuery, useState } from '@templates/storefront'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import EmptyState from '@/components/EmptyState.vue'
import FilterPanel from '@/components/FilterPanel.vue'
import Modal from '@/components/Modal.vue'
import ProductCard from '@/components/ProductCard.vue'

const { filters, setQuery, toggleBrand, clear, results, heading, chips } = useShopQuery()
useHead({ title: () => `${heading.value} | آرکا` })
const view = useState<'grid' | 'list'>('g-view', () => 'grid')
const sheet = ref(false)
const sortSheet = ref(false)
const cart = useCart()
const page = ref(1)
const per = 12
watch(results, () => (page.value = 1))
const pages = computed(() => Math.max(1, Math.ceil(results.value.length / per)))
const visible = computed(() => results.value.slice((page.value - 1) * per, page.value * per))
function goto(n: number) {
  page.value = n
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div class="wrap">
    <Breadcrumbs :items="[{ label: 'فروشگاه', to: filters.category || filters.q ? '/shop' : undefined }, ...(filters.category || filters.q ? [{ label: heading }] : [])]" />
    <div class="mb-6 flex items-end gap-4 rounded-[2rem] bg-tint-a px-6 py-8 text-zinc-900"><h1 class="text-3xl font-black">{{ heading }}</h1><span class="mb-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-primary">{{ fa(results.length) }} کالا</span></div>
    <div>
      <section class="min-w-0">
        <div class="no-scrollbar mb-4 flex gap-2 overflow-x-auto pb-1">
          <button class="chip shrink-0" :class="!filters.category && 'chip-on'" @click="setQuery({ category: undefined })">همه</button>
          <button v-for="c in categories" :key="c.slug" class="chip shrink-0" :class="filters.category === c.slug && 'chip-on'" @click="setQuery({ category: c.slug })">{{ c.title }}</button>
        </div>
        <div class="card mb-4 hidden items-center gap-1 px-4 py-2 lg:flex">
          <button class="btn btn-soft me-3 h-9 px-3 text-xs" @click="sheet = true"><SlidersHorizontal class="size-4" />فیلترها <span v-if="chips.length" class="badge bg-primary text-white">{{ fa(chips.length) }}</span></button>
          <ArrowDownUp class="size-4 text-muted" /><span class="me-2 text-sm font-bold">مرتب‌سازی:</span>
          <button v-for="s in sortOptions" :key="s.key" class="rounded-lg px-3 py-2 text-sm transition" :class="filters.sort === s.key ? 'font-bold text-primary' : 'text-muted hover:text-ink'" @click="setQuery({ sort: s.key })">{{ s.label }}</button>
          <div class="ms-auto flex gap-1"><button class="icon-btn size-9" :class="view === 'grid' && 'bg-primary-soft text-primary'" aria-label="نمای شبکه‌ای" @click="view = 'grid'"><LayoutGrid class="size-4" /></button><button class="icon-btn size-9" :class="view === 'list' && 'bg-primary-soft text-primary'" aria-label="نمای لیستی" @click="view = 'list'"><List class="size-4" /></button></div>
        </div>
        <div class="mb-4 flex gap-2 lg:hidden">
          <button class="btn btn-line h-10 flex-1" @click="sheet = true"><SlidersHorizontal class="size-4" />فیلترها <span v-if="chips.length" class="badge bg-primary text-white">{{ fa(chips.length) }}</span></button>
          <button class="btn btn-line h-10 flex-1" @click="sortSheet = true"><ArrowDownUp class="size-4" />{{ sortOptions.find((s) => s.key === filters.sort)?.label }}</button>
        </div>
        <div v-if="chips.length" class="mb-4 flex flex-wrap gap-2"><button v-for="c in chips" :key="c.label" class="chip chip-on" @click="c.clear()">{{ c.label }}<X class="size-3.5" /></button></div>
        <template v-if="results.length">
          <div v-if="view === 'grid'" class="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"><ProductCard v-for="p in visible" :key="p.id" :product="p" /></div>
          <div v-else class="space-y-3">
            <article v-for="p in visible" :key="p.id" class="card flex gap-4 p-3">
              <RouterLink :to="`/product/${p.slug}`" class="shrink-0"><img :src="p.image" :alt="p.title" class="size-28 rounded-xl object-cover md:size-36"></RouterLink>
              <div class="flex min-w-0 flex-1 flex-col">
                <RouterLink :to="`/product/${p.slug}`" class="line-clamp-2 font-bold leading-7 hover:text-primary">{{ p.title }}</RouterLink>
                <p class="mt-1 flex items-center gap-1 text-xs text-muted"><Star class="size-3.5 fill-star text-star" />{{ fa(p.rating) }} · {{ getBrand(p.brand)?.title }}</p>
                <ul class="mt-2 hidden flex-wrap gap-1.5 md:flex"><li v-for="f in p.features" :key="f[0]" class="badge bg-sunken font-medium text-muted">{{ f[0] }}: {{ f[1] }}</li></ul>
                <div class="mt-auto flex items-end justify-between pt-2"><div><del v-if="p.oldPrice" class="block text-xs text-muted">{{ fa(p.oldPrice) }}</del><b>{{ toman(p.price) }}</b></div><button class="btn btn-primary h-9 px-3 text-xs" @click="cart.add(p.id)"><Plus class="size-4" />افزودن</button></div>
              </div>
            </article>
          </div>
          <nav v-if="pages > 1" class="mt-8 flex justify-center gap-1.5" aria-label="صفحه‌بندی"><button v-for="n in pages" :key="n" class="grid size-10 place-items-center rounded-xl text-sm font-bold" :class="n === page ? 'bg-primary text-white' : 'card hover:border-primary'" @click="goto(n)">{{ fa(n) }}</button></nav>
        </template>
        <EmptyState v-else title="کالایی پیدا نشد" text="فیلترها را تغییر دهید یا عبارت دیگری جستجو کنید."><button class="btn btn-primary" @click="clear">حذف فیلترها</button></EmptyState>
      </section>
    </div>
    <Modal v-model="sheet" title="فیلترها" side="right"><FilterPanel :filters="filters" :count="results.length" class="!border-0" @set="setQuery" @brand="toggleBrand" @clear="clear" /><template #footer><button class="btn btn-primary w-full" @click="sheet = false">نمایش {{ fa(results.length) }} کالا</button></template></Modal>
    <Modal v-model="sortSheet" title="مرتب‌سازی"><button v-for="s in sortOptions" :key="s.key" class="flex w-full items-center justify-between rounded-xl p-3 text-sm" :class="filters.sort === s.key ? 'bg-primary-soft font-bold text-primary' : 'hover:bg-sunken'" @click="setQuery({ sort: s.key }); sortSheet = false">{{ s.label }}</button></Modal>
  </div>
</template>
