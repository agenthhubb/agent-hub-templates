<script setup lang="ts">
import { computed } from 'vue'
import { X, Plus } from 'lucide-vue-next'
import { COMPARE_LIMIT, fa, toman, useCart, useCompare, useHead } from '@templates/storefront'
import PCrumbs from '@/components/PCrumbs.vue'
import PEmpty from '@/components/PEmpty.vue'

useHead({ title: 'مقایسه | پرتو' })
const compare = useCompare()
const cart = useCart()
const rows = computed(() => {
  const keys = new Map<string, string>()
  compare.items.value.forEach((p) => p.specs.forEach((g) => g.items.forEach(([k]) => keys.set(k, g.title))))
  return [...keys.keys()].map((k) => ({ k, vals: compare.items.value.map((p) => p.specs.flatMap((g) => g.items).find(([x]) => x === k)?.[1] ?? '—') }))
})
</script>

<template>
  <div class="box">
    <PCrumbs :items="[{ label: 'مقایسه کالاها' }]" />
    <h1 class="mb-6 text-3xl font-black">مقایسه کالاها</h1>
    <PEmpty v-if="!compare.items.value.length" title="لیست مقایسه خالی است" text="در کارت کالاها روی آیکون مقایسه بزن (حداکثر ۴ کالا)." emoji="⚖️"><RouterLink to="/shop" class="p-btn p-btn-main">انتخاب کالا</RouterLink></PEmpty>
    <div v-else class="tile overflow-x-auto p-3">
      <table class="w-full min-w-[640px] text-sm">
        <thead>
          <tr>
            <th class="w-40" />
            <th v-for="p in compare.items.value" :key="p.id" class="p-2 align-top">
              <div class="relative rounded-3xl bg-primary/[.04] p-3 text-right">
                <button class="glass absolute left-2 top-2 grid size-8 place-items-center rounded-full" aria-label="حذف" @click="compare.toggle(p.id)"><X class="size-4" /></button>
                <img :src="p.image" alt="" class="mx-auto aspect-square w-28 rounded-2xl object-cover">
                <RouterLink :to="`/product/${p.slug}`" class="mt-3 line-clamp-2 block text-xs font-bold leading-5">{{ p.title }}</RouterLink>
                <p class="mt-2 font-black">{{ toman(p.price) }}</p>
                <button class="p-btn p-btn-main mt-3 h-9 w-full text-xs" @click="cart.add(p.id)">افزودن به سبد</button>
              </div>
            </th>
            <th v-if="compare.items.value.length < COMPARE_LIMIT" class="p-2 align-top"><RouterLink to="/shop" class="grid h-full min-h-60 place-items-center rounded-3xl border-2 border-dashed border-primary/30 text-primary"><Plus class="size-7" /></RouterLink></th>
          </tr>
        </thead>
        <tbody class="sep">
          <tr><td class="p-3 text-muted">امتیاز</td><td v-for="p in compare.items.value" :key="p.id" class="p-3 font-semibold">{{ fa(p.rating) }} از ۵</td></tr>
          <tr v-for="r in rows" :key="r.k"><td class="p-3 text-muted">{{ r.k }}</td><td v-for="(v, i) in r.vals" :key="i" class="p-3 font-semibold">{{ v }}</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
