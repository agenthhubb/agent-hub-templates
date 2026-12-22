<script setup lang="ts">
import { computed } from 'vue'
import { X, GitCompareArrows, Plus } from 'lucide-vue-next'
import { COMPARE_LIMIT, fa, getBrand, toman, useCart, useCompare, useHead } from '@templates/storefront'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import EmptyState from '@/components/EmptyState.vue'

useHead({ title: 'مقایسه کالا | نوبار' })
const compare = useCompare()
const cart = useCart()
const rows = computed(() => {
  const keys = new Set<string>()
  compare.items.value.forEach((p) => p.specs.forEach((g) => g.items.forEach((r) => keys.add(r[0]))))
  return [...keys].map((k) => ({ k, v: compare.items.value.map((p) => p.specs.flatMap((g) => g.items).find((r) => r[0] === k)?.[1] ?? '—') }))
})
</script>

<template>
  <div class="wrap">
    <Breadcrumbs :items="[{ label: 'مقایسه کالا' }]" />
    <div class="mb-5 flex items-center justify-between"><h1 class="text-2xl font-black">مقایسه کالا</h1><button v-if="compare.items.value.length" class="text-xs font-bold text-hot" @click="compare.clear()">پاک کردن همه</button></div>
    <EmptyState v-if="!compare.items.value.length" title="کالایی برای مقایسه انتخاب نشده" :text="`تا ${fa(COMPARE_LIMIT)} کالا را با دکمه مقایسه روی کارت‌ها اضافه کنید.`"><template #icon><GitCompareArrows class="size-9" /></template><RouterLink to="/shop" class="btn btn-primary">انتخاب کالا</RouterLink></EmptyState>
    <div v-else class="card overflow-x-auto">
      <table class="w-full min-w-[640px] text-sm">
        <thead>
          <tr>
            <th class="w-40 p-4" />
            <th v-for="p in compare.items.value" :key="p.id" class="p-4 align-top font-normal">
              <div class="relative"><button class="absolute left-0 top-0 grid size-7 place-items-center rounded-lg bg-sunken" aria-label="حذف" @click="compare.toggle(p.id)"><X class="size-4" /></button><img :src="p.image" :alt="p.title" class="mx-auto size-28 rounded-2xl object-cover"><RouterLink :to="`/product/${p.slug}`" class="mt-3 line-clamp-2 block text-xs font-bold leading-5 hover:text-primary">{{ p.title }}</RouterLink><p class="mt-2 font-black">{{ toman(p.price) }}</p><button class="btn btn-soft mt-3 h-9 w-full text-xs" @click="cart.add(p.id)"><Plus class="size-4" />افزودن</button></div>
            </th>
            <th v-if="compare.items.value.length < COMPARE_LIMIT" class="p-4 align-middle"><RouterLink to="/shop" class="mx-auto grid size-28 place-items-center rounded-2xl border-2 border-dashed border-line text-muted hover:border-primary hover:text-primary"><Plus class="size-6" /></RouterLink></th>
          </tr>
        </thead>
        <tbody>
          <tr class="border-t border-line"><td class="p-4 font-bold text-muted">امتیاز</td><td v-for="p in compare.items.value" :key="p.id" class="p-4 text-center">{{ fa(p.rating) }} از ۵</td></tr>
          <tr class="border-t border-line"><td class="p-4 font-bold text-muted">برند</td><td v-for="p in compare.items.value" :key="p.id" class="p-4 text-center">{{ getBrand(p.brand)?.title }}</td></tr>
          <tr v-for="r in rows" :key="r.k" class="border-t border-line odd:bg-sunken/40"><td class="p-4 font-bold text-muted">{{ r.k }}</td><td v-for="(v, i) in r.v" :key="i" class="p-4 text-center">{{ v }}</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
