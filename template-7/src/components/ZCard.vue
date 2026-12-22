<script setup lang="ts">
import { computed, ref } from 'vue'
import { Heart, Plus, Star, Check, GitCompareArrows } from 'lucide-vue-next'
import { discountPercent, fa, getBrand, useCart, useCompare, useWishlist, type Product } from '@templates/storefront'

const props = defineProps<{ product: Product; tone?: string }>()
const wish = useWishlist()
const cart = useCart()
const compare = useCompare()
const off = computed(() => discountPercent(props.product.price, props.product.oldPrice))
const added = ref(false)
function add() {
  cart.add(props.product.id)
  added.value = true
  setTimeout(() => (added.value = false), 1400)
}
const alt = computed(() => props.product.images[1])
</script>

<template>
  <article class="group relative">
    <div class="relative overflow-hidden rounded-[1.25rem] bg-soft" :class="tone">
      <RouterLink :to="`/product/${product.slug}`" class="block aspect-[4/5]">
        <img :src="product.image" :alt="product.title" class="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-[1.04]" loading="lazy">
        <img v-if="alt" :src="alt.replace('w=1000', 'w=600')" alt="" class="absolute inset-0 size-full object-cover opacity-0 transition duration-500 group-hover:opacity-100" loading="lazy">
      </RouterLink>
      <div class="absolute right-3 top-3 flex flex-col items-start gap-1">
        <span v-if="off" class="z-tag bg-lime text-[#121212]">−{{ fa(off) }}٪</span>
        <span v-if="product.tags.includes('new')" class="z-tag bg-card">تازه</span>
        <span v-if="product.stock <= 3" class="z-tag bg-ink text-page">آخرین‌ها</span>
      </div>
      <div class="absolute left-3 top-3 flex flex-col gap-1.5">
        <button class="grid size-9 place-items-center rounded-full bg-card/80 backdrop-blur transition hover:bg-card" :aria-label="wish.has(product.id) ? 'حذف از علاقه‌مندی' : 'افزودن به علاقه‌مندی'" @click="wish.toggle(product.id)">
          <Heart class="size-4" :class="wish.has(product.id) && 'fill-ink'" />
        </button>
        <button class="grid size-9 place-items-center rounded-full bg-card/80 opacity-0 backdrop-blur transition group-hover:opacity-100" :class="compare.has(product.id) && '!opacity-100 bg-lime text-[#121212]'" aria-label="مقایسه" @click="compare.toggle(product.id)">
          <GitCompareArrows class="size-4" />
        </button>
      </div>
      <button class="absolute inset-x-3 bottom-3 flex h-11 items-center justify-center gap-2 rounded-full text-sm font-bold transition duration-300 md:translate-y-14 md:group-hover:translate-y-0" :class="added ? 'bg-lime text-[#121212]' : 'bg-ink text-page'" @click="add">
        <Check v-if="added" class="size-4" stroke-width="3" /><Plus v-else class="size-4" /> {{ added ? 'اضافه شد' : 'افزودن به سبد' }}
      </button>
    </div>
    <div class="px-1 pt-3">
      <div class="flex items-center justify-between">
        <p class="eyebrow">{{ getBrand(product.brand)?.en }}</p>
        <p class="flex items-center gap-1 text-[11px] font-bold"><Star class="size-3 fill-ink" /> {{ fa(product.rating) }}</p>
      </div>
      <RouterLink :to="`/product/${product.slug}`" class="mt-1 line-clamp-2 text-sm font-bold leading-6 hover:underline hover:underline-offset-4">{{ product.title }}</RouterLink>
      <div class="mt-2 flex items-baseline gap-2">
        <p class="text-base font-black">{{ fa(product.price) }}<span class="mr-1 text-[10px] font-semibold text-muted">تومان</span></p>
        <del v-if="off" class="text-xs text-muted">{{ fa(product.oldPrice!) }}</del>
      </div>
      <div v-if="product.colors.length > 1" class="mt-2 flex gap-1">
        <span v-for="c in product.colors" :key="c.hex" class="size-3 rounded-full ring-1 ring-line" :style="{ background: c.hex }" :title="c.name" />
      </div>
    </div>
  </article>
</template>
