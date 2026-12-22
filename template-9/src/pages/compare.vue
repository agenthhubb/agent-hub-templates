<script setup lang="ts">
import { computed, ref } from 'vue'
import { X, Plus } from 'lucide-vue-next'
import { COMPARE_LIMIT, fa, getBrand, useCart, useCompare, useHead } from '@templates/storefront'
import VCrumbs from '@/components/VCrumbs.vue'
import VEmpty from '@/components/VEmpty.vue'
import VSwitch from '@/components/VSwitch.vue'

useHead({ title: 'مقایسه | ولت' })
const compare = useCompare()
const cart = useCart()
const diffOnly = ref(false)
const rows = computed(() => {
  const keys: string[] = []
  compare.items.value.forEach((p) => p.specs.forEach((g) => g.items.forEach(([k]) => !keys.includes(k) && keys.push(k))))
  return keys
    .map((k) => ({ k, vals: compare.items.value.map((p) => p.specs.flatMap((g) => g.items).find(([x]) => x === k)?.[1] ?? '—') }))
    .filter((r) => !diffOnly.value || new Set(r.vals).size > 1)
})
const cheapest = computed(() => Math.min(...compare.items.value.map((p) => p.price)))
const best = computed(() => Math.max(...compare.items.value.map((p) => p.rating)))
</script>

<template>
  <div class="shell">
    <VCrumbs :items="[{ label: 'compare' }]" />
    <div class="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div><p class="kicker">// diff.tool</p><h1 class="mt-1 text-3xl font-black">مقایسه فنی</h1></div>
      <div v-if="compare.items.value.length > 1" class="panel px-4"><VSwitch v-model="diffOnly" label="فقط تفاوت‌ها" /></div>
    </div>
    <VEmpty v-if="!compare.items.value.length" code="0/4" title="هیچ کالایی برای مقایسه انتخاب نشده" text="روی آیکون مقایسه در کارت‌ها بزن."><RouterLink to="/shop" class="v-btn v-btn-volt">انتخاب کالا</RouterLink></VEmpty>
    <div v-else class="panel overflow-x-auto">
      <table class="w-full min-w-[720px] text-sm">
        <thead>
          <tr class="border-b border-edge">
            <th class="mono w-44 bg-panel-2 p-4 text-right align-bottom text-[10px] text-dim">{{ compare.items.value.length }}/{{ COMPARE_LIMIT }} SLOTS</th>
            <th v-for="p in compare.items.value" :key="p.id" class="relative border-r border-edge p-4 text-right align-top">
              <button class="v-ico absolute left-3 top-3 size-7" aria-label="حذف" @click="compare.toggle(p.id)"><X class="size-3.5" /></button>
              <img :src="p.image" alt="" class="aspect-square w-24 rounded-lg object-cover">
              <RouterLink :to="`/product/${p.slug}`" class="mt-3 line-clamp-2 block text-xs font-bold leading-5 hover:text-volt">{{ p.title }}</RouterLink>
              <button class="v-btn v-btn-volt mt-3 h-8 w-full text-xs" @click="cart.add(p.id)">افزودن به سبد</button>
            </th>
            <th v-if="compare.items.value.length < COMPARE_LIMIT" class="border-r border-edge p-4"><RouterLink to="/shop" class="grid h-40 place-items-center rounded-lg border border-dashed border-edge text-dim hover:border-volt hover:text-volt"><Plus class="size-6" /></RouterLink></th>
          </tr>
        </thead>
        <tbody class="rows">
          <tr><td class="bg-panel-2 p-3 text-dim">قیمت</td><td v-for="p in compare.items.value" :key="p.id" class="mono border-r border-edge p-3 font-bold" :class="p.price === cheapest && 'text-ok'">{{ fa(p.price) }} <span v-if="p.price === cheapest" class="v-tag bg-ok/10">BEST</span></td></tr>
          <tr><td class="bg-panel-2 p-3 text-dim">امتیاز</td><td v-for="p in compare.items.value" :key="p.id" class="mono border-r border-edge p-3 font-bold" :class="p.rating === best && 'text-volt'">{{ p.rating }} / 5</td></tr>
          <tr><td class="bg-panel-2 p-3 text-dim">برند</td><td v-for="p in compare.items.value" :key="p.id" class="mono border-r border-edge p-3">{{ getBrand(p.brand)?.en }}</td></tr>
          <tr v-for="r in rows" :key="r.k"><td class="bg-panel-2 p-3 text-dim">{{ r.k }}</td><td v-for="(v, i) in r.vals" :key="i" class="mono border-r border-edge p-3 font-semibold">{{ v }}</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
