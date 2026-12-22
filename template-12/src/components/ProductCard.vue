<script setup lang="ts">
import { computed } from 'vue'
import { Plus, Check, Heart, Star, GitCompareArrows } from 'lucide-vue-next'
import { discountPercent, fa, useCart, useCompare, useWishlist, type Product } from '@templates/storefront'

const props = defineProps<{ product: Product; sold?: boolean }>()
const cart = useCart()
const wish = useWishlist()
const compare = useCompare()
const off = computed(() => discountPercent(props.product.price, props.product.oldPrice))
const inCart = computed(() => cart.qtyOf(props.product.id) > 0)
</script>

<template>
  <article class="group card relative flex h-full min-w-0 flex-col p-3 transition hover:-translate-y-1 hover:shadow-[0_22px_40px_-26px_rgb(240_83_45/.6)]">
    <div class="relative">
      <RouterLink :to="`/product/${product.slug}`" class="arch block aspect-[5/6] overflow-hidden bg-tint-a"><img :src="product.image" :alt="product.title" class="size-full object-cover transition duration-500 group-hover:scale-105" loading="lazy"></RouterLink>
      <span v-if="off" class="absolute -left-1 top-6 rounded-r-full bg-primary py-1 pl-2 pr-3 text-[11px] font-black text-white shadow-lg">{{ fa(off) }}٪−</span>
      <div class="absolute bottom-2 right-2 flex gap-1 transition md:translate-y-1 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
        <button class="grid size-8 place-items-center rounded-full bg-surface/95 shadow" :aria-label="wish.has(product.id) ? 'حذف از علاقه‌مندی' : 'افزودن به علاقه‌مندی'" @click="wish.toggle(product.id)"><Heart class="size-4" :class="wish.has(product.id) && 'fill-hot text-hot'" /></button>
        <button class="grid size-8 place-items-center rounded-full bg-surface/95 shadow" :class="compare.has(product.id) && 'text-primary'" aria-label="مقایسه" @click="compare.toggle(product.id)"><GitCompareArrows class="size-4" /></button>
      </div>
    </div>
    <div class="mt-3 flex items-center justify-between gap-2 text-[11px] text-muted">
      <span class="flex items-center gap-1"><Star class="size-3.5 fill-star text-star" /><b class="text-ink">{{ fa(product.rating) }}</b></span>
      <span class="flex gap-1"><span v-for="c in product.colors.slice(0, 4)" :key="c.name" class="size-3 rounded-full border border-black/10" :style="{ background: c.hex }" :title="c.name" /></span>
    </div>
    <RouterLink :to="`/product/${product.slug}`" class="mt-1.5 line-clamp-2 min-h-[2.75rem] text-[13px] font-semibold leading-[1.375rem] hover:text-primary">{{ product.title }}</RouterLink>
    <div v-if="sold" class="mt-2"><div class="h-1.5 overflow-hidden rounded-full bg-sunken"><span class="block h-full rounded-full bg-gradient-to-l from-primary to-primary-2" :style="{ width: product.soldPercent + '%' }" /></div><p class="mt-1 text-[10px] text-muted">{{ fa(product.soldPercent) }}٪ فروخته شد</p></div>
    <div class="mt-auto flex items-center justify-between gap-2 pt-3">
      <div class="min-w-0">
        <del v-if="off" class="block text-[11px] text-muted">{{ fa(product.oldPrice!) }}</del>
        <p class="font-black">{{ fa(product.price) }} <span class="text-[10px] font-medium text-muted">تومان</span></p>
      </div>
      <button class="flex h-9 shrink-0 items-center gap-1 rounded-full px-3 text-xs font-bold transition" :class="inCart ? 'bg-primary-soft text-primary' : 'bg-primary text-white hover:brightness-110'" :aria-label="inCart ? 'در سبد' : 'افزودن به سبد'" @click="cart.add(product.id)"><Check v-if="inCart" class="size-4" /><Plus v-else class="size-4" /><span class="hidden sm:inline">{{ inCart ? 'در سبد' : 'خرید' }}</span></button>
    </div>
  </article>
</template>
