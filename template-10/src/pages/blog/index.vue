<script setup lang="ts">
import { fa, posts, useHead } from '@templates/storefront'
import MCrumbs from '@/components/MCrumbs.vue'

useHead({ title: 'یادداشت‌ها — مینو' })
const [lead, ...rest] = posts
</script>

<template>
  <div class="frame">
    <MCrumbs :items="[{ label: 'یادداشت‌ها' }]" />
    <h1 class="border-b border-rule pb-6 text-5xl font-black md:text-8xl">یادداشت‌ها</h1>
    <RouterLink v-if="lead" :to="`/blog/${lead.slug}`" class="group grid gap-8 border-b border-rule py-10 lg:grid-cols-2">
      <div class="aspect-[3/2] overflow-hidden bg-sub"><img :src="lead.image" :alt="lead.title" class="size-full object-cover transition duration-700 group-hover:scale-105"></div>
      <div class="flex flex-col justify-center"><p class="label">{{ lead.category }} · {{ lead.date }}</p><p class="mt-4 text-3xl font-black leading-[1.4] group-hover:text-accent md:text-5xl md:leading-[1.3]">{{ lead.title }}</p><p class="mt-5 max-w-lg leading-8 text-mute">{{ lead.excerpt }}</p></div>
    </RouterLink>
    <ul class="ruled border-b border-soft">
      <li v-for="(p, i) in rest" :key="p.slug">
        <RouterLink :to="`/blog/${p.slug}`" class="group grid grid-cols-[1fr_100px] items-center gap-6 py-6 md:grid-cols-[60px_1fr_200px_160px]">
          <span class="num hidden text-xs text-mute md:block">{{ fa(String(i + 2).padStart(2, '0')) }}</span>
          <div><p class="text-xl font-black leading-8 group-hover:text-accent">{{ p.title }}</p><p class="label mt-1">{{ p.category }} · {{ fa(p.readMinutes) }} دقیقه</p></div>
          <p class="hidden text-sm text-mute md:block">{{ p.date }}</p>
          <img :src="p.image" alt="" class="aspect-[3/2] w-full object-cover grayscale transition group-hover:grayscale-0" loading="lazy">
        </RouterLink>
      </li>
    </ul>
  </div>
</template>
