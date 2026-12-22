<script setup lang="ts">
import { computed, ref } from 'vue'
import { filterProducts, type SortKey } from '@templates/storefront'
import ProductCard from '@/components/ProductCard.vue'

const tabs = [['newest', 'جدیدترین'], ['bestseller', 'پرفروش‌ترین'], ['discount', 'بیشترین تخفیف'], ['rating', 'محبوب‌ترین']] as const
const tab = ref<SortKey>('newest')
const list = computed(() => filterProducts({ sort: tab.value }).slice(0, 10))
</script>

<template>
  <section>
    <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
      <h2 class="text-xl font-black">ویترین نوبار</h2>
      <div class="flex gap-1 rounded-2xl bg-surface p-1 shadow-sm ring-1 ring-line"><button v-for="t in tabs" :key="t[0]" class="rounded-xl px-3 py-2 text-xs font-bold transition md:px-4" :class="tab === t[0] ? 'bg-primary text-white' : 'text-muted hover:text-ink'" @click="tab = t[0]">{{ t[1] }}</button></div>
    </div>
    <div class="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5"><ProductCard v-for="p in list" :key="p.id" :product="p" /></div>
    <div class="mt-6 text-center"><RouterLink :to="`/shop?sort=${tab}`" class="btn btn-line">مشاهده همه کالاها</RouterLink></div>
  </section>
</template>
