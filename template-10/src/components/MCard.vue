<script setup lang="ts">
import { computed } from 'vue'
import { discountPercent, fa, getBrand, getCategory, useCart, useWishlist, type Product } from '@templates/storefront'

const props = defineProps<{ product: Product; index?: number }>()
const cart = useCart()
const wish = useWishlist()
const off = computed(() => discountPercent(props.product.price, props.product.oldPrice))
const alt = computed(() => props.product.images[1] ?? props.product.image)
</script>

<template>
  <article class="group relative flex h-full min-w-0 flex-col">
    <RouterLink :to="`/product/${product.slug}`" class="relative block aspect-[4/5] overflow-hidden bg-sub">
      <img :src="product.image" :alt="product.title" class="absolute inset-0 size-full object-cover transition duration-700 group-hover:opacity-0" loading="lazy">
      <img :src="alt" alt="" class="absolute inset-0 size-full scale-105 object-cover opacity-0 transition duration-700 group-hover:scale-100 group-hover:opacity-100" loading="lazy">
      <span v-if="index !== undefined" class="num absolute right-3 top-3 text-xs">{{ fa(String(index + 1).padStart(2, '0')) }}</span>
      <span v-if="off" class="num absolute left-3 top-3 bg-accent px-1.5 py-0.5 text-[11px] font-semibold text-white">−{{ fa(off) }}٪</span>
    </RouterLink>
    <div class="flex flex-1 flex-col pt-3 text-sm">
      <div class="flex items-start justify-between gap-3">
        <RouterLink :to="`/product/${product.slug}`" class="leading-6 hover:text-accent">{{ product.en }}</RouterLink>
        <button class="shrink-0 text-lg leading-6" :class="wish.has(product.id) ? 'text-accent' : 'text-soft hover:text-fg'" :aria-label="wish.has(product.id) ? 'حذف از علاقه‌مندی' : 'افزودن به علاقه‌مندی'" @click="wish.toggle(product.id)">{{ wish.has(product.id) ? '●' : '○' }}</button>
      </div>
      <p class="label mt-0.5">{{ getCategory(product.category)?.title }} · {{ getBrand(product.brand)?.title }}</p>
      <div class="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1 pt-3">
        <p class="num"><del v-if="off" class="ms-2 text-xs text-mute">{{ fa(product.oldPrice!) }}</del>{{ fa(product.price) }} <span class="text-[11px] text-mute">تومان</span></p>
        <button class="m-link text-xs font-semibold opacity-100 transition md:opacity-0 md:group-hover:opacity-100" @click="cart.add(product.id)">+ افزودن</button>
      </div>
    </div>
  </article>
</template>
