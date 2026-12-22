<script setup lang="ts">
import { computed } from 'vue'
import { Heart, ShoppingBag, Star, GitCompareArrows, Check } from 'lucide-vue-next'
import { discountPercent, fa, getBrand, useCart, useCompare, useWishlist, type Product } from '@templates/storefront'

const props = defineProps<{ product: Product }>()
const wish = useWishlist()
const cart = useCart()
const compare = useCompare()
const off = computed(() => discountPercent(props.product.price, props.product.oldPrice))
const inCart = computed(() => cart.qtyOf(props.product.id) > 0)
</script>

<template>
  <article class="group tile relative flex h-full min-w-0 flex-col p-2.5 transition duration-300 hover:-translate-y-1">
    <div class="relative overflow-hidden rounded-[1.4rem] bg-gradient-to-br from-primary/[.07] to-peach/[.12]">
      <RouterLink :to="`/product/${product.slug}`" class="block aspect-square">
        <img :src="product.image" :alt="product.title" class="size-full object-cover transition duration-500 group-hover:scale-105" loading="lazy">
      </RouterLink>
      <span v-if="off" class="p-badge absolute right-2.5 top-2.5 bg-gradient-to-l from-[#e46fb1] to-peach text-white shadow">{{ fa(off) }}٪ تخفیف</span>
      <span v-else-if="product.tags.includes('new')" class="p-badge absolute right-2.5 top-2.5 bg-mint text-ink">جدید</span>
      <div class="absolute left-2.5 top-2.5 flex flex-col gap-1.5">
        <button class="glass grid size-9 place-items-center rounded-full" :aria-label="wish.has(product.id) ? 'حذف از علاقه‌مندی' : 'افزودن به علاقه‌مندی'" @click="wish.toggle(product.id)"><Heart class="size-4" :class="wish.has(product.id) && 'fill-rose-500 text-rose-500'" /></button>
        <button class="glass grid size-9 place-items-center rounded-full opacity-0 transition group-hover:opacity-100" :class="compare.has(product.id) && '!opacity-100 text-primary'" aria-label="مقایسه" @click="compare.toggle(product.id)"><GitCompareArrows class="size-4" /></button>
      </div>
    </div>
    <div class="flex flex-1 flex-col px-1.5 pb-1 pt-3">
      <div class="flex items-center justify-between text-[11px] text-muted">
        <span>{{ getBrand(product.brand)?.title }}</span>
        <span class="flex items-center gap-0.5 font-bold text-ink"><Star class="size-3.5 fill-amber-400 text-amber-400" />{{ fa(product.rating) }}</span>
      </div>
      <RouterLink :to="`/product/${product.slug}`" class="mt-1 line-clamp-2 min-h-[2.8rem] text-[13px] font-semibold leading-[1.4rem] hover:text-primary">{{ product.title }}</RouterLink>
      <div class="mt-auto flex items-end justify-between pt-3">
        <div>
          <del v-if="off" class="block text-[11px] text-muted">{{ fa(product.oldPrice!) }}</del>
          <p class="text-[15px] font-black">{{ fa(product.price) }} <span class="text-[10px] font-medium text-muted">تومان</span></p>
        </div>
        <button class="grid size-10 place-items-center rounded-full text-white shadow-lg transition" :class="inCart ? 'bg-mint !text-ink shadow-mint/40' : 'bg-gradient-to-br from-primary to-primary-2 shadow-primary/30 hover:scale-105'" :aria-label="inCart ? 'در سبد' : 'افزودن به سبد'" @click="cart.add(product.id)">
          <Check v-if="inCart" class="size-5" /><ShoppingBag v-else class="size-[18px]" />
        </button>
      </div>
    </div>
  </article>
</template>
