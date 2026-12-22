<script setup lang="ts">
import { DynIcon, categories } from '@templates/storefront'
</script>

<template>
  <section class="card p-4 md:p-5">
    <div class="no-scrollbar flex justify-between gap-4 overflow-x-auto">
      <RouterLink v-for="c in categories" :key="c.slug" :to="`/shop?category=${c.slug}`" class="group flex w-20 shrink-0 flex-col items-center gap-2 text-center">
        <span class="grid size-16 place-items-center rounded-full bg-primary-soft text-primary transition group-hover:bg-primary group-hover:text-white"><DynIcon :name="c.icon" class="size-7" /></span>
        <span class="text-[11px] font-bold">{{ c.title }}</span>
      </RouterLink>
    </div>
  </section>
</template>
