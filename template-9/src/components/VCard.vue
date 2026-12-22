<script setup lang="ts">
import { computed } from 'vue'
import { Heart, Plus, Check, GitCompareArrows, Star } from 'lucide-vue-next'
import { discountPercent, fa, getBrand, useCart, useCompare, useWishlist, type Product } from '@templates/storefront'

const props = defineProps<{ product: Product }>()
const cart = useCart()
const wish = useWishlist()
const compare = useCompare()
const off = computed(() => discountPercent(props.product.price, props.product.oldPrice))
const inCart = computed(() => cart.qtyOf(props.product.id) > 0)
</script>

<template>
  <article class="group panel relative flex h-full min-w-0 flex-col overflow-hidden transition hover:border-volt/60 hover:shadow-[0_0_0_1px_rgb(61_123_255/.35),0_20px_40px_-20px_rgb(61_123_255/.5)]">
    <div class="relative aspect-[4/3] overflow-hidden border-b border-edge bg-panel-2">
      <RouterLink :to="`/product/${product.slug}`" class="block size-full"><img :src="product.image" :alt="product.title" class="size-full object-cover transition duration-500 group-hover:scale-105" loading="lazy"></RouterLink>
      <div class="absolute right-2 top-2 flex gap-1">
        <span v-if="off" class="v-tag bg-hot text-white">-{{ off }}%</span>
        <span v-if="product.tags.includes('new')" class="v-tag bg-cyan text-ink">NEW</span>
      </div>
      <div class="absolute left-2 top-2 flex flex-col gap-1 opacity-100 transition md:opacity-0 md:group-hover:opacity-100">
        <button class="grid size-8 place-items-center rounded-md bg-panel/90 backdrop-blur" :aria-label="wish.has(product.id) ? 'حذف از علاقه‌مندی' : 'علاقه‌مندی'" @click="wish.toggle(product.id)"><Heart class="size-4" :class="wish.has(product.id) && 'fill-hot text-hot'" /></button>
        <button class="grid size-8 place-items-center rounded-md bg-panel/90 backdrop-blur" :class="compare.has(product.id) && 'text-volt'" aria-label="مقایسه" @click="compare.toggle(product.id)"><GitCompareArrows class="size-4" /></button>
      </div>
    </div>
    <div class="flex flex-1 flex-col p-3.5">
      <div class="mono flex items-center justify-between text-[10px] text-dim"><span class="uppercase">{{ getBrand(product.brand)?.en }}</span><span class="flex items-center gap-1"><Star class="size-3 fill-amber-400 text-amber-400" />{{ product.rating }} · {{ product.reviewCount }}</span></div>
      <RouterLink :to="`/product/${product.slug}`" class="mt-1.5 line-clamp-2 min-h-[2.6rem] text-[13px] font-bold leading-[1.3rem] hover:text-volt">{{ product.title }}</RouterLink>
      <ul class="mt-3 space-y-1 text-[11px]">
        <li v-for="f in product.features.slice(0, 3)" :key="f[0]" class="flex justify-between gap-2"><span class="text-dim">{{ f[0] }}</span><span class="mono truncate font-semibold">{{ f[1] }}</span></li>
      </ul>
      <div class="mt-auto flex items-end justify-between gap-2 border-t border-dashed border-edge pt-3 mt-3">
        <div><del v-if="off" class="mono block text-[10px] text-dim">{{ fa(product.oldPrice!) }}</del><p class="mono text-[15px] font-extrabold">{{ fa(product.price) }}<span class="ms-1 font-sans text-[10px] font-medium text-dim">تومان</span></p></div>
        <button class="grid size-9 place-items-center rounded-lg transition" :class="inCart ? 'bg-ok/15 text-ok' : 'bg-volt text-white hover:bg-[#5a8fff]'" :aria-label="inCart ? 'در سبد' : 'افزودن به سبد'" @click="cart.add(product.id)"><Check v-if="inCart" class="size-4" /><Plus v-else class="size-4" /></button>
      </div>
    </div>
  </article>
</template>
