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
  <article class="group card relative flex h-full min-w-0 flex-col p-3 transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--color-shadow)]">
    <div class="relative">
      <RouterLink :to="`/product/${product.slug}`" class="block aspect-square overflow-hidden rounded-xl border-2 border-edge bg-sunken"><img :src="product.image" :alt="product.title" class="size-full object-cover transition duration-500 group-hover:scale-105" loading="lazy"></RouterLink>
      <span v-if="off" class="sticker absolute -right-2 -top-2 grid size-11 rotate-12 place-items-center rounded-full bg-accent text-[11px] font-black text-zinc-900">{{ fa(off) }}٪</span>
      <div class="absolute left-2 top-2 flex flex-col gap-1">
        <span v-for="c in product.colors.slice(0, 3)" :key="c.name" class="size-3 rounded-full border border-black/10" :style="{ background: c.hex }" :title="c.name" />
      </div>
      <div class="absolute bottom-2 left-2 flex gap-1 opacity-100 transition md:translate-y-1 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
        <button class="grid size-8 place-items-center rounded-lg bg-surface/95 shadow" :aria-label="wish.has(product.id) ? 'حذف از علاقه‌مندی' : 'افزودن به علاقه‌مندی'" @click="wish.toggle(product.id)"><Heart class="size-4" :class="wish.has(product.id) && 'fill-hot text-hot'" /></button>
        <button class="grid size-8 place-items-center rounded-lg bg-surface/95 shadow" :class="compare.has(product.id) && 'text-primary'" aria-label="مقایسه" @click="compare.toggle(product.id)"><GitCompareArrows class="size-4" /></button>
      </div>
    </div>
    <div class="mt-3 flex items-center justify-between text-[11px] text-muted">
      <span class="flex items-center gap-1"><Star class="size-3.5 fill-star text-star" /><b class="text-ink">{{ fa(product.rating) }}</b> ({{ fa(product.reviewCount) }})</span>
      <span class="flex items-center gap-1"><span class="size-1.5 rounded-full" :class="product.stock < 6 ? 'bg-hot' : 'bg-primary'" />{{ product.stock < 6 ? 'رو به اتمام' : 'موجود' }}</span>
    </div>
    <RouterLink :to="`/product/${product.slug}`" class="mt-1.5 line-clamp-2 min-h-[2.75rem] text-[13px] font-semibold leading-[1.375rem] hover:text-primary">{{ product.title }}</RouterLink>
    <div v-if="sold" class="mt-2"><div class="h-1.5 overflow-hidden rounded-full bg-sunken"><span class="block h-full rounded-full bg-gradient-to-l from-primary to-primary-2" :style="{ width: product.soldPercent + '%' }" /></div><p class="mt-1 text-[10px] text-muted">{{ fa(product.soldPercent) }}٪ فروخته شد</p></div>
    <div class="mt-auto flex items-end justify-between gap-2 pt-3">
      <div class="min-w-0">
        <del v-if="off" class="block text-[11px] text-muted">{{ fa(product.oldPrice!) }}</del>
        <p class="font-black">{{ fa(product.price) }} <span class="text-[10px] font-medium text-muted">تومان</span></p>
      </div>
      <button class="grid size-9 shrink-0 place-items-center rounded-xl transition" :class="inCart ? 'sticker bg-accent text-zinc-900' : 'sticker bg-primary text-white hover:bg-primary-2'" :aria-label="inCart ? 'در سبد' : 'افزودن به سبد'" @click="cart.add(product.id)"><Check v-if="inCart" class="size-4" /><Plus v-else class="size-4" /></button>
    </div>
  </article>
</template>
