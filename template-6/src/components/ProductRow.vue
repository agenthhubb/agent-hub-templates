<script setup lang="ts">
import { fa, type Product } from '@templates/storefront'
import Stars from '@/components/Stars.vue'

defineProps<{ product: Product; index?: number }>()
</script>

<template>
  <RouterLink :to="`/product/${product.slug}`" class="group flex items-center gap-3 rounded-2xl p-2 transition hover:bg-page">
    <span v-if="index" class="w-6 shrink-0 text-center text-2xl font-black text-brand-500/80">{{ fa(index) }}</span>
    <img :src="product.image" :alt="product.title" class="size-20 shrink-0 rounded-xl bg-page object-cover" loading="lazy">
    <div class="min-w-0 flex-1">
      <p class="line-clamp-2 text-[13px] leading-6 group-hover:text-brand-600">{{ product.title }}</p>
      <div class="mt-1 flex items-center justify-between">
        <Stars :value="product.rating" size="size-3" />
        <p class="text-sm font-extrabold">{{ fa(product.price) }} <span class="text-[10px] font-normal text-muted">تومان</span></p>
      </div>
    </div>
  </RouterLink>
</template>
