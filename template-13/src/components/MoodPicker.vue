<script setup lang="ts">
import { computed, ref } from 'vue'
import { products } from '@templates/storefront'
import ProductCard from '@/components/ProductCard.vue'

const moods = [
  { k: 'work', t: 'برای کار', cats: ['laptop', 'office', 'accessory'] },
  { k: 'music', t: 'برای موسیقی', cats: ['audio', 'speaker'] },
  { k: 'play', t: 'برای بازی', cats: ['gaming', 'tablet'] },
  { k: 'move', t: 'برای ورزش و سفر', cats: ['watch', 'camera', 'mobile'] },
] as const
const m = ref<(typeof moods)[number]['k']>('music')
const list = computed(() => products.filter((p) => (moods.find((x) => x.k === m.value)!.cats as readonly string[]).includes(p.category)).slice(0, 8))
</script>

<template>
  <section class="card bg-tint-b p-5 text-zinc-900 md:p-8">
    <h2 class="text-2xl font-black md:text-3xl">چی لازم داری؟</h2>
    <div class="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
      <button v-for="x in moods" :key="x.k" class="sticker shrink-0 rounded-full px-5 py-2.5 text-sm font-black transition" :class="m === x.k ? 'bg-primary text-white' : 'bg-white hover:-translate-y-0.5'" @click="m = x.k">{{ x.t }}</button>
    </div>
    <div class="mt-6 grid grid-cols-2 gap-4 text-ink md:grid-cols-4"><ProductCard v-for="p in list" :key="p.id" :product="p" /></div>
  </section>
</template>
