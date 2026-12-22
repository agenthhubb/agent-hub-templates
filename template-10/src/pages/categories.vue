<script setup lang="ts">
import { byCategory, categories, fa, useHead } from '@templates/storefront'
import MCrumbs from '@/components/MCrumbs.vue'

useHead({ title: 'دسته‌ها — مینو' })
</script>

<template>
  <div class="frame">
    <MCrumbs :items="[{ label: 'دسته‌ها' }]" />
    <h1 class="border-b border-rule pb-6 text-5xl font-black md:text-8xl">دسته‌ها</h1>
    <div class="grid gap-px bg-rule md:grid-cols-2 lg:grid-cols-3">
      <RouterLink v-for="(c, i) in categories" :key="c.slug" :to="`/shop?category=${c.slug}`" class="group bg-bg p-4 pb-6">
        <div class="aspect-[4/3] overflow-hidden bg-sub"><img :src="c.image" :alt="c.title" class="size-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" loading="lazy"></div>
        <div class="mt-4 flex items-baseline gap-3"><span class="num text-xs text-mute">{{ fa(String(i + 1).padStart(2, '0')) }}</span><p class="flex-1 text-2xl font-black group-hover:text-accent">{{ c.title }}</p><span class="num text-xs text-mute">{{ fa(byCategory(c.slug).length) }} شیء</span></div>
      </RouterLink>
    </div>
  </div>
</template>
