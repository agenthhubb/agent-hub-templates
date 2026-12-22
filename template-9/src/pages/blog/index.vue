<script setup lang="ts">
import { computed, ref } from 'vue'
import { posts, useHead } from '@templates/storefront'
import VCrumbs from '@/components/VCrumbs.vue'

useHead({ title: 'بررسی‌ها | ولت' })
const cat = ref('all')
const cats = [...new Set(posts.map((p) => p.category))]
const list = computed(() => (cat.value === 'all' ? posts : posts.filter((p) => p.category === cat.value)))
</script>

<template>
  <div class="shell">
    <VCrumbs :items="[{ label: 'reviews' }]" />
    <p class="kicker">// reviews.log</p>
    <h1 class="mt-1 text-3xl font-black">بررسی‌ها و راهنماها</h1>
    <div class="my-5 flex flex-wrap gap-1.5"><button class="v-chip" :class="cat === 'all' && 'v-chip-on'" @click="cat = 'all'">همه</button><button v-for="c in cats" :key="c" class="v-chip" :class="cat === c && 'v-chip-on'" @click="cat = c">{{ c }}</button></div>
    <div class="panel overflow-hidden">
      <RouterLink v-for="(p, n) in list" :key="p.slug" :to="`/blog/${p.slug}`" class="group grid grid-cols-[96px_1fr] items-center gap-4 border-b border-edge p-4 last:border-0 hover:bg-panel-2 md:grid-cols-[40px_180px_1fr_140px]">
        <span class="mono hidden text-xs text-dim md:block">{{ String(n + 1).padStart(2, '0') }}</span>
        <img :src="p.image" alt="" class="aspect-video w-full rounded-md object-cover" loading="lazy">
        <div><p class="mono text-[10px] text-volt">{{ p.category }}</p><p class="mt-1 font-bold leading-7 group-hover:text-volt">{{ p.title }}</p><p class="mt-1 hidden text-sm text-dim md:line-clamp-1">{{ p.excerpt }}</p></div>
        <p class="mono hidden text-left text-[11px] text-dim md:block">{{ p.date }}<br>{{ p.readMinutes }} MIN</p>
      </RouterLink>
    </div>
  </div>
</template>
