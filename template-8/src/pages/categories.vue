<script setup lang="ts">
import { byCategory, categories, fa, useHead } from '@templates/storefront'
import PCrumbs from '@/components/PCrumbs.vue'

useHead({ title: 'دسته‌بندی‌ها | پرتو' })
const tints = ['from-[#ede8ff] to-[#f9e9ff]', 'from-[#ffe9df] to-[#fff4e0]', 'from-[#dcf7ef] to-[#e8f4ff]', 'from-[#fde4ee] to-[#efe8ff]']
</script>

<template>
  <div class="box">
    <PCrumbs :items="[{ label: 'دسته‌بندی‌ها' }]" />
    <h1 class="mb-6 text-3xl font-black">همه دسته‌ها</h1>
    <div class="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      <RouterLink v-for="(c, i) in categories" :key="c.slug" :to="`/shop?category=${c.slug}`" class="group tile overflow-hidden p-3">
        <div class="aspect-[4/3] overflow-hidden rounded-[1.4rem] bg-gradient-to-br p-3 dark:from-primary/10 dark:to-peach/10" :class="tints[i % 4]"><img :src="c.image" :alt="c.title" class="size-full rounded-2xl object-cover transition duration-500 group-hover:scale-105"></div>
        <div class="flex items-center justify-between p-2 pt-3"><p class="font-black">{{ c.title }}</p><span class="p-badge bg-primary/10 text-primary">{{ fa(byCategory(c.slug).length) }} کالا</span></div>
        <div class="flex gap-1.5 px-2 pb-1"><img v-for="p in byCategory(c.slug).slice(0, 4)" :key="p.id" :src="p.image" alt="" class="size-9 rounded-xl object-cover"></div>
      </RouterLink>
    </div>
  </div>
</template>
