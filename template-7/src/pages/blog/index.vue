<script setup lang="ts">
import { computed, ref } from 'vue'
import { fa, posts, useHead } from '@templates/storefront'
import ZCrumbs from '@/components/ZCrumbs.vue'

useHead({ title: 'ژورنال زیگ' })
const tags = ['همه', ...new Set(posts.map((p) => p.category))]
const tag = ref('همه')
const list = computed(() => posts.filter((p) => tag.value === 'همه' || p.category === tag.value))
</script>

<template>
  <div class="wrap">
    <ZCrumbs :items="[{ label: 'ژورنال' }]" />
    <header class="border-b border-line pb-10">
      <p class="eyebrow">Zig Journal — شماره ۴۸</p>
      <h1 class="mt-3 text-6xl font-black tracking-tighter md:text-[9rem] md:leading-[0.9]">ژورنال.</h1>
      <p class="mt-6 max-w-lg text-muted">راهنمای خرید، بررسی‌ها و قصه‌هایی از دنیای تکنولوژی؛ نوشته تیم زیگ.</p>
    </header>
    <div class="no-scrollbar flex gap-2 overflow-x-auto py-6">
      <button v-for="t in tags" :key="t" class="z-pill" :class="tag === t && 'z-pill-on'" @click="tag = t">{{ t }}</button>
    </div>
    <div class="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
      <RouterLink v-for="(p, i) in list" :key="p.slug" :to="`/blog/${p.slug}`" class="group" :class="i === 0 && tag === 'همه' && 'md:col-span-2 lg:col-span-2'">
        <div class="overflow-hidden rounded-[1.5rem] bg-soft"><img :src="p.image" :alt="p.title" class="w-full object-cover transition duration-700 group-hover:scale-105" :class="i === 0 && tag === 'همه' ? 'aspect-[16/9]' : 'aspect-[4/3]'" loading="lazy"></div>
        <div class="mt-4 flex items-center gap-3 text-xs font-bold text-muted"><span class="text-ink">{{ fa(String(i + 1).padStart(2, '0')) }}</span><span class="h-px w-6 bg-line" />{{ p.category }} · {{ p.date }}</div>
        <p class="mt-2 font-black leading-snug group-hover:underline group-hover:underline-offset-4" :class="i === 0 && tag === 'همه' ? 'text-3xl' : 'text-xl'">{{ p.title }}</p>
        <p class="mt-2 line-clamp-2 text-sm leading-7 text-muted">{{ p.excerpt }}</p>
      </RouterLink>
    </div>
  </div>
</template>
