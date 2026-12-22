<script setup lang="ts">
import { ref, watch } from 'vue'
import { SlidersHorizontal, X, Search } from 'lucide-vue-next'
import { brands, categories, fa, priceBands, sortOptions, useHead, useShopQuery } from '@templates/storefront'
import PCard from '@/components/PCard.vue'
import PCrumbs from '@/components/PCrumbs.vue'
import PEmpty from '@/components/PEmpty.vue'
import PModal from '@/components/PModal.vue'
import PSwitch from '@/components/PSwitch.vue'

const { filters, setQuery, toggleBrand, clear, results, heading, chips } = useShopQuery()
useHead({ title: () => `${heading.value} | پرتو` })
const sheet = ref(false)
const shown = ref(12)
watch(results, () => (shown.value = 12))
const bandOn = (b: { min?: number; max?: number }) => filters.value.min === b.min && filters.value.max === b.max
const setBand = (b: { min?: number; max?: number }) => (bandOn(b) ? setQuery({ min: undefined, max: undefined }) : setQuery({ min: b.min ? String(b.min) : undefined, max: b.max ? String(b.max) : undefined }))
</script>

<template>
  <div class="box">
    <PCrumbs :items="[{ label: 'فروشگاه', to: filters.category || filters.q ? '/shop' : undefined }, ...(filters.category || filters.q ? [{ label: heading }] : [])]" />
    <section class="relative mb-6 overflow-hidden rounded-[2.25rem] bg-gradient-to-l from-[#efeaff] to-[#ffe9df] p-6 dark:from-[#1d1840] dark:to-[#2b1a17] md:p-10">
      <div class="pointer-events-none absolute -left-16 -top-16 size-72 rounded-full bg-primary/25 blur-3xl" />
      <p class="relative text-xs font-bold text-primary">فروشگاه پرتو</p>
      <h1 class="relative mt-2 text-3xl font-black md:text-4xl">{{ heading }}</h1>
      <p class="relative mt-2 text-sm text-muted">{{ fa(results.length) }} کالا پیدا شد</p>
    </section>

    <div class="no-scrollbar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4">
      <button class="p-chip" :class="!filters.category && 'p-chip-on'" @click="setQuery({ category: undefined })">همه</button>
      <button v-for="c in categories" :key="c.slug" class="p-chip" :class="filters.category === c.slug && 'p-chip-on'" @click="setQuery({ category: c.slug })">{{ c.title }}</button>
    </div>

    <div class="glass sticky top-24 z-30 mb-5 flex flex-wrap items-center gap-2 rounded-full p-2 lg:top-28">
      <button class="p-btn p-btn-main h-10 px-4" @click="sheet = true"><SlidersHorizontal class="size-4" />فیلترها<span v-if="chips.length" class="grid size-5 place-items-center rounded-full bg-white/25 text-[10px]">{{ fa(chips.length) }}</span></button>
      <div class="no-scrollbar flex flex-1 gap-1.5 overflow-x-auto">
        <button v-for="c in chips" :key="c.label" class="p-chip h-9 shrink-0 bg-primary/10" @click="c.clear()">{{ c.label }} <X class="size-3.5" /></button>
        <button v-if="chips.length" class="h-9 shrink-0 px-2 text-xs font-bold text-rose-500" @click="clear">پاک کردن همه</button>
      </div>
      <select :value="filters.sort" class="h-10 rounded-full bg-primary/[.06] px-4 text-sm font-semibold outline-none" aria-label="مرتب‌سازی" @change="setQuery({ sort: ($event.target as HTMLSelectElement).value })">
        <option v-for="s in sortOptions" :key="s.key" :value="s.key">{{ s.label }}</option>
      </select>
    </div>

    <div v-if="results.length" class="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4">
      <PCard v-for="p in results.slice(0, shown)" :key="p.id" :product="p" />
    </div>
    <PEmpty v-else title="چیزی پیدا نشد" text="فیلترها را کمتر کن یا عبارت دیگری جستجو کن." emoji="🔍"><button class="p-btn p-btn-main" @click="clear">حذف فیلترها</button></PEmpty>
    <div v-if="shown < results.length" class="mt-10 text-center">
      <p class="mb-3 text-xs text-muted">{{ fa(shown) }} از {{ fa(results.length) }} کالا</p>
      <button class="p-btn glass px-10" @click="shown += 8">نمایش بیشتر</button>
    </div>

    <PModal v-model="sheet" title="فیلترها">
      <div class="space-y-6">
        <form class="relative" @submit.prevent>
          <Search class="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input :value="filters.q" class="p-input pr-10" placeholder="جستجو در نتایج…" aria-label="جستجو" @change="setQuery({ q: ($event.target as HTMLInputElement).value || undefined })">
        </form>
        <div>
          <p class="p-label">برند</p>
          <div class="flex flex-wrap gap-2"><button v-for="b in brands" :key="b.slug" class="p-chip" :class="filters.brands?.includes(b.slug) && 'p-chip-on'" @click="toggleBrand(b.slug)">{{ b.title }}</button></div>
        </div>
        <div>
          <p class="p-label">محدوده قیمت</p>
          <div class="grid grid-cols-2 gap-2"><button v-for="b in priceBands" :key="b.label" class="p-chip justify-center" :class="bandOn(b) && 'p-chip-on'" @click="setBand(b)">{{ b.label }}</button></div>
        </div>
        <div class="sep rounded-3xl bg-primary/[.04] px-4">
          <PSwitch :model-value="!!filters.inStock" label="فقط کالاهای موجود" @update:model-value="(v) => setQuery({ stock: v ? '1' : undefined })" />
          <PSwitch :model-value="!!filters.discounted" label="فقط تخفیف‌دارها" @update:model-value="(v) => setQuery({ discounted: v ? '1' : undefined })" />
        </div>
      </div>
      <template #footer>
        <button class="p-btn p-btn-ghost" @click="clear">پاک کردن</button>
        <button class="p-btn p-btn-main flex-1" @click="sheet = false">نمایش {{ fa(results.length) }} کالا</button>
      </template>
    </PModal>
  </div>
</template>
