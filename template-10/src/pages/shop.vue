<script setup lang="ts">
import { ref, watch } from 'vue'
import { brands, categories, fa, priceBands, sortOptions, useHead, useShopQuery } from '@templates/storefront'
import MCard from '@/components/MCard.vue'
import MCheck from '@/components/MCheck.vue'
import MCrumbs from '@/components/MCrumbs.vue'
import MEmpty from '@/components/MEmpty.vue'
import MSheet from '@/components/MSheet.vue'

const { filters, setQuery, toggleBrand, clear, results, heading, chips } = useShopQuery()
useHead({ title: () => `${heading.value} — مینو` })
const sheet = ref(false)
const shown = ref(12)
watch(results, () => (shown.value = 12))
const bandOn = (b: { min?: number; max?: number }) => filters.value.min === b.min && filters.value.max === b.max
const setBand = (b: { min?: number; max?: number }) => (bandOn(b) ? setQuery({ min: undefined, max: undefined }) : setQuery({ min: b.min ? String(b.min) : undefined, max: b.max ? String(b.max) : undefined }))
</script>

<template>
  <div class="frame">
    <MCrumbs :items="[{ label: 'فروشگاه', to: filters.category || filters.q ? '/shop' : undefined }, ...(filters.category || filters.q ? [{ label: heading }] : [])]" />
    <div class="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-6">
      <h1 class="text-5xl font-black tracking-tight md:text-8xl">{{ heading }}</h1>
      <p class="num text-sm text-mute">{{ fa(results.length) }} شیء</p>
    </div>
    <div class="grid gap-10 pt-6 lg:grid-cols-[200px_1fr]">
      <aside class="hidden lg:block">
        <div class="sticky top-24 space-y-8 text-sm">
          <div>
            <p class="label mb-3">دسته</p>
            <ul class="space-y-1.5">
              <li><button class="m-link" :class="!filters.category && 'on font-black'" @click="setQuery({ category: undefined })">همه</button></li>
              <li v-for="c in categories" :key="c.slug"><button class="m-link" :class="filters.category === c.slug && 'on font-black'" @click="setQuery({ category: c.slug })">{{ c.title }}</button></li>
            </ul>
          </div>
          <div>
            <p class="label mb-3">برند</p>
            <ul class="space-y-1.5"><li v-for="b in brands" :key="b.slug"><button class="flex items-center gap-2" @click="toggleBrand(b.slug)"><span class="size-2.5 border border-rule" :class="filters.brands?.includes(b.slug) && 'border-accent bg-accent'" />{{ b.title }}</button></li></ul>
          </div>
          <div>
            <p class="label mb-3">قیمت</p>
            <ul class="space-y-1.5"><li v-for="b in priceBands" :key="b.label"><button class="m-link" :class="bandOn(b) && 'on font-black'" @click="setBand(b)">{{ b.label }}</button></li></ul>
          </div>
          <div class="ruled border-y border-soft">
            <MCheck :model-value="!!filters.inStock" label="موجود" @update:model-value="(v) => setQuery({ stock: v ? '1' : undefined })" />
            <MCheck :model-value="!!filters.discounted" label="با تخفیف" @update:model-value="(v) => setQuery({ discounted: v ? '1' : undefined })" />
          </div>
        </div>
      </aside>
      <section class="min-w-0">
        <div class="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <button class="m-btn m-btn-line h-9 px-4 lg:hidden" @click="sheet = true">فیلتر{{ chips.length ? ` (${fa(chips.length)})` : '' }}</button>
          <button v-for="c in chips" :key="c.label" class="hidden text-accent lg:inline" @click="c.clear()">{{ c.label }} ×</button>
          <button v-if="chips.length" class="m-link hidden text-mute lg:inline" @click="clear">پاک کردن</button>
          <label class="ms-auto flex items-center gap-2"><span class="label">ترتیب</span>
            <select :value="filters.sort" class="border-b border-rule bg-transparent py-1 outline-none" @change="setQuery({ sort: ($event.target as HTMLSelectElement).value })"><option v-for="s in sortOptions" :key="s.key" :value="s.key">{{ s.label }}</option></select>
          </label>
        </div>
        <div v-if="results.length" class="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3"><MCard v-for="p in results.slice(0, shown)" :key="p.id" :product="p" /></div>
        <MEmpty v-else title="چیزی پیدا نشد." text="فیلترها را کم کن یا کلمه دیگری امتحان کن."><button class="m-btn m-btn-fill" @click="clear">حذف فیلترها</button></MEmpty>
        <div v-if="shown < results.length" class="mt-16 border-t border-rule pt-6 text-center"><button class="m-btn m-btn-line" @click="shown += 9">بیشتر ({{ fa(results.length - shown) }})</button></div>
      </section>
    </div>
    <MSheet v-model="sheet" title="فیلتر">
      <p class="label mt-2">دسته</p>
      <div class="mt-3 flex flex-wrap gap-2 text-sm"><button v-for="c in categories" :key="c.slug" class="border px-3 py-1.5" :class="filters.category === c.slug ? 'border-fg bg-fg text-bg' : 'border-soft'" @click="setQuery({ category: filters.category === c.slug ? undefined : c.slug })">{{ c.title }}</button></div>
      <p class="label mt-8">برند</p>
      <div class="mt-3 flex flex-wrap gap-2 text-sm"><button v-for="b in brands" :key="b.slug" class="border px-3 py-1.5" :class="filters.brands?.includes(b.slug) ? 'border-fg bg-fg text-bg' : 'border-soft'" @click="toggleBrand(b.slug)">{{ b.title }}</button></div>
      <p class="label mt-8">قیمت</p>
      <div class="mt-3 grid grid-cols-2 gap-2 text-sm"><button v-for="b in priceBands" :key="b.label" class="border px-3 py-2" :class="bandOn(b) ? 'border-fg bg-fg text-bg' : 'border-soft'" @click="setBand(b)">{{ b.label }}</button></div>
      <div class="ruled mt-8 border-y border-soft">
        <MCheck :model-value="!!filters.inStock" label="فقط موجود" @update:model-value="(v) => setQuery({ stock: v ? '1' : undefined })" />
        <MCheck :model-value="!!filters.discounted" label="فقط با تخفیف" @update:model-value="(v) => setQuery({ discounted: v ? '1' : undefined })" />
      </div>
      <template #footer><button class="m-btn m-btn-line" @click="clear">پاک</button><button class="m-btn m-btn-fill flex-1" @click="sheet = false">نمایش {{ fa(results.length) }}</button></template>
    </MSheet>
  </div>
</template>
