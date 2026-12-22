<script setup lang="ts">
import { computed } from 'vue'
import { fa, useCart, useCompare, useHead } from '@templates/storefront'
import MCrumbs from '@/components/MCrumbs.vue'
import MEmpty from '@/components/MEmpty.vue'

useHead({ title: 'مقایسه — مینو' })
const compare = useCompare()
const cart = useCart()
const rows = computed(() => {
  const keys: string[] = []
  compare.items.value.forEach((p) => p.specs.forEach((g) => g.items.forEach(([k]) => !keys.includes(k) && keys.push(k))))
  return keys.map((k) => ({ k, vals: compare.items.value.map((p) => p.specs.flatMap((g) => g.items).find(([x]) => x === k)?.[1] ?? '—') }))
})
</script>

<template>
  <div class="frame">
    <MCrumbs :items="[{ label: 'مقایسه' }]" />
    <h1 class="border-b border-rule pb-6 text-5xl font-black md:text-8xl">مقایسه</h1>
    <MEmpty v-if="!compare.items.value.length" title="چیزی برای مقایسه نیست." text="در صفحه هر کالا «+ مقایسه» را بزن. تا ۴ کالا."><RouterLink to="/shop" class="m-btn m-btn-fill">انتخاب کالا ←</RouterLink></MEmpty>
    <div v-else class="overflow-x-auto pt-8">
      <table class="w-full min-w-[640px] text-sm">
        <thead><tr>
          <th class="w-40" />
          <th v-for="p in compare.items.value" :key="p.id" class="px-3 pb-6 text-right align-top font-normal">
            <img :src="p.image" alt="" class="aspect-[4/5] w-full max-w-40 object-cover">
            <RouterLink :to="`/product/${p.slug}`" class="mt-3 block font-black hover:text-accent">{{ p.en }}</RouterLink>
            <p class="num mt-1">{{ fa(p.price) }}</p>
            <div class="mt-3 flex gap-4 text-xs"><button class="m-link" @click="cart.add(p.id)">+ سبد</button><button class="m-link text-mute" @click="compare.toggle(p.id)">حذف</button></div>
          </th>
        </tr></thead>
        <tbody class="ruled border-y border-rule">
          <tr><td class="py-3 text-mute">امتیاز</td><td v-for="p in compare.items.value" :key="p.id" class="num px-3 py-3">{{ fa(p.rating) }}</td></tr>
          <tr v-for="r in rows" :key="r.k" :class="new Set(r.vals).size > 1 && 'bg-sub'"><td class="py-3 text-mute">{{ r.k }}</td><td v-for="(v, i) in r.vals" :key="i" class="px-3 py-3">{{ v }}</td></tr>
        </tbody>
      </table>
      <p class="label mt-3">ردیف‌های خاکستری با هم فرق دارند.</p>
    </div>
  </div>
</template>
