<script setup lang="ts">
import { computed, ref } from 'vue'
import { GitCompareArrows, X, Plus, Search } from 'lucide-vue-next'
import { COMPARE_LIMIT, fa, filterProducts, getBrand, toman, useCart, useCompare, useHead } from '@templates/storefront'
import BottomSheet from '@/components/BottomSheet.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import EmptyState from '@/components/EmptyState.vue'
import Stars from '@/components/Stars.vue'

useHead({ title: 'مقایسه کالا | تکانو' })
const compare = useCompare()
const cart = useCart()
const pickOpen = ref(false)
const q = ref('')
const candidates = computed(() => filterProducts({ q: q.value }).filter((p) => !compare.has(p.id)))
const rows = computed(() => {
  const keys = new Set<string>()
  compare.items.value.forEach((p) => p.features.forEach((f) => keys.add(f[0])))
  return [...keys]
})
</script>

<template>
  <div class="container-x">
    <Breadcrumbs :items="[{ label: 'مقایسه کالا' }]" />
    <h1 class="mb-5 text-2xl font-black">مقایسه کالا</h1>
    <EmptyState v-if="!compare.items.value.length" title="هنوز کالایی برای مقایسه انتخاب نکرده‌اید" :text="`تا ${fa(COMPARE_LIMIT)} کالا را با آیکون مقایسه روی کارت محصول اضافه کنید.`">
      <template #icon><GitCompareArrows /></template>
      <button class="btn btn-primary" @click="pickOpen = true"><Plus class="size-4" /> افزودن کالا</button>
    </EmptyState>
    <div v-else class="card overflow-x-auto">
      <table class="w-full min-w-[720px] table-fixed text-sm">
        <thead>
          <tr>
            <th class="w-40 p-4 text-right align-bottom"><button class="text-xs font-semibold text-brand-600" @click="compare.clear()">پاک کردن همه</button></th>
            <th v-for="p in compare.items.value" :key="p.id" class="p-4 align-top font-normal">
              <div class="relative">
                <button class="absolute -left-1 -top-1 grid size-7 place-items-center rounded-full bg-page" aria-label="حذف" @click="compare.toggle(p.id)"><X class="size-4" /></button>
                <img :src="p.image" :alt="p.title" class="mx-auto aspect-square w-32 rounded-2xl bg-page object-cover">
                <RouterLink :to="`/product/${p.slug}`" class="mt-3 line-clamp-2 block text-[13px] font-bold leading-6">{{ p.title }}</RouterLink>
                <p class="mt-2 font-black">{{ toman(p.price) }}</p>
                <button class="btn btn-primary mt-3 h-9 w-full text-xs" @click="cart.add(p.id)">افزودن به سبد</button>
              </div>
            </th>
            <th v-if="compare.items.value.length < COMPARE_LIMIT" class="p-4 align-top">
              <button class="grid aspect-square w-full place-items-center rounded-2xl border-2 border-dashed border-line text-muted hover:border-brand-400 hover:text-brand-600" @click="pickOpen = true"><span class="flex flex-col items-center gap-1 text-xs"><Plus class="size-6" /> افزودن کالا</span></button>
            </th>
          </tr>
        </thead>
        <tbody class="divide-line">
          <tr><td class="bg-page/50 p-4 font-bold">برند</td><td v-for="p in compare.items.value" :key="p.id" class="p-4 text-center">{{ getBrand(p.brand)?.title }}</td></tr>
          <tr><td class="bg-page/50 p-4 font-bold">امتیاز</td><td v-for="p in compare.items.value" :key="p.id" class="p-4 text-center"><Stars :value="p.rating" /></td></tr>
          <tr v-for="k in rows" :key="k"><td class="bg-page/50 p-4 font-bold">{{ k }}</td><td v-for="p in compare.items.value" :key="p.id" class="p-4 text-center text-muted">{{ p.features.find((f) => f[0] === k)?.[1] ?? '—' }}</td></tr>
        </tbody>
      </table>
    </div>
    <BottomSheet v-model="pickOpen" title="انتخاب کالا برای مقایسه">
      <div class="relative mb-3"><Search class="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted" /><input v-model="q" class="input pr-9" placeholder="نام کالا"></div>
      <button v-for="p in candidates" :key="p.id" class="flex w-full items-center gap-3 rounded-xl p-2 text-right hover:bg-page" @click="compare.toggle(p.id); pickOpen = false">
        <img :src="p.image" alt="" class="size-12 rounded-lg object-cover"><span class="line-clamp-1 flex-1 text-sm">{{ p.title }}</span><Plus class="size-4 text-brand-500" />
      </button>
    </BottomSheet>
  </div>
</template>
