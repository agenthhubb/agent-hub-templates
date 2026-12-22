<script setup lang="ts">
import { ArrowUpLeft } from 'lucide-vue-next'
import { categories, useHead } from '@templates/storefront'
import BrandMarquee from '@/components/BrandMarquee.vue'
import ZCrumbs from '@/components/ZCrumbs.vue'

useHead({ title: 'دسته‌ها | زیگ' })
const spans = ['md:col-span-2 md:row-span-2', '', '', 'md:col-span-2', '', '', '', 'md:col-span-2', '', '']
</script>

<template>
  <div class="wrap">
    <ZCrumbs :items="[{ label: 'دسته‌ها' }]" />
    <h1 class="pb-8 text-4xl font-black tracking-tight md:text-6xl">همه دسته‌ها</h1>
    <div class="grid auto-rows-[220px] grid-cols-2 gap-3 md:grid-cols-4">
      <RouterLink v-for="(c, i) in categories" :key="c.slug" :to="`/shop?category=${c.slug}`" class="group relative overflow-hidden rounded-[1.5rem] bg-soft" :class="spans[i]">
        <img :src="c.image.replace('w=400', 'w=900')" :alt="c.title" class="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105" loading="lazy">
        <span class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div class="absolute inset-x-5 bottom-5 flex items-end justify-between text-white">
          <div><p class="text-[10px] font-bold uppercase tracking-widest opacity-70" dir="ltr">{{ c.en }}</p><p class="text-xl font-black md:text-2xl">{{ c.title }}</p></div>
          <span class="grid size-10 place-items-center rounded-full bg-white text-[#121212] transition group-hover:rotate-45"><ArrowUpLeft class="size-4" /></span>
        </div>
      </RouterLink>
    </div>
    <BrandMarquee class="mt-20" />
  </div>
</template>
