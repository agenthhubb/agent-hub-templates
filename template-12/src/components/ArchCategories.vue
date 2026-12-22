<script setup lang="ts">
import { categories } from '@templates/storefront'
</script>

<template>
  <section>
    <div class="mb-6 text-center"><p class="text-xs font-bold text-primary">دسته‌بندی‌ها</p><h2 class="mt-1 text-2xl font-black">از کجا شروع کنیم؟</h2></div>
    <div class="grid grid-cols-3 gap-3 sm:grid-cols-5 md:gap-4 lg:grid-cols-10">
      <RouterLink v-for="c in categories" :key="c.slug" :to="`/shop?category=${c.slug}`" class="group text-center">
        <span class="arch relative block aspect-[3/4] overflow-hidden bg-tint-a"><img :src="c.image" :alt="c.title" class="size-full object-cover transition duration-500 group-hover:scale-110" loading="lazy"><span class="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent opacity-0 transition group-hover:opacity-100" /></span>
        <span class="mt-2 block text-xs font-bold group-hover:text-primary md:text-sm">{{ c.title }}</span>
      </RouterLink>
    </div>
  </section>
</template>
