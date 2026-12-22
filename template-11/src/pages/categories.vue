<script setup lang="ts">
import { ChevronLeft } from 'lucide-vue-next'
import { DynIcon, categories, useHead } from '@templates/storefront'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import TabbedGrid from '@/components/TabbedGrid.vue'

useHead({ title: 'دسته‌بندی‌ها | نوبار' })
</script>

<template>
  <div class="wrap">
    <Breadcrumbs :items="[{ label: 'دسته‌بندی‌ها' }]" />
    <h1 class="mb-5 text-2xl font-black">همه دسته‌بندی‌ها</h1>
    <div class="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
      <RouterLink v-for="c in categories" :key="c.slug" :to="`/shop?category=${c.slug}`" class="group card overflow-hidden p-3 transition hover:border-primary">
        <div class="relative aspect-square overflow-hidden rounded-2xl bg-sunken"><img :src="c.image" :alt="c.title" class="size-full object-cover transition duration-500 group-hover:scale-105" loading="lazy"><span class="absolute right-2 top-2 grid size-9 place-items-center rounded-xl bg-surface/90 text-primary"><DynIcon :name="c.icon" class="size-4" /></span></div>
        <div class="mt-3 flex items-center justify-between px-1"><div><p class="font-black">{{ c.title }}</p><p class="text-[11px] text-muted" dir="ltr" style="text-align: right">{{ c.en }}</p></div><ChevronLeft class="size-5 text-muted transition group-hover:-translate-x-1 group-hover:text-primary" /></div>
      </RouterLink>
    </div>
    <div class="mt-12"><TabbedGrid /></div>
  </div>
</template>
