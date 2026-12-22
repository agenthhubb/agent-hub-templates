<script setup lang="ts">
import { computed } from 'vue'
import { Plus, Star } from 'lucide-vue-next'
import { discountPercent, fa, getBrand, toman, useCart, type Product } from '@templates/storefront'

const props = defineProps<{ product: Product }>()
const cart = useCart()
const off = computed(() => discountPercent(props.product.price, props.product.oldPrice))
</script>

<template>
  <article class="panel grid grid-cols-[88px_1fr] items-center gap-4 p-3 transition hover:border-volt/60 md:grid-cols-[110px_1fr_1.2fr_auto]">
    <RouterLink :to="`/product/${product.slug}`"><img :src="product.image" :alt="product.title" class="aspect-square w-full rounded-lg object-cover" loading="lazy"></RouterLink>
    <div class="min-w-0">
      <p class="mono text-[10px] uppercase text-dim">{{ getBrand(product.brand)?.en }} · {{ product.en }}</p>
      <RouterLink :to="`/product/${product.slug}`" class="mt-1 line-clamp-2 text-sm font-bold leading-6 hover:text-volt">{{ product.title }}</RouterLink>
      <p class="mono mt-1 flex items-center gap-1 text-[11px] text-dim"><Star class="size-3 fill-amber-400 text-amber-400" />{{ product.rating }} ({{ product.reviewCount }})</p>
      <p class="mono mt-2 font-extrabold md:hidden">{{ toman(product.price) }}</p>
    </div>
    <dl class="hidden grid-cols-2 gap-x-4 gap-y-1.5 text-[11px] md:grid">
      <template v-for="f in product.features" :key="f[0]"><dt class="text-dim">{{ f[0] }}</dt><dd class="mono truncate font-semibold">{{ f[1] }}</dd></template>
    </dl>
    <div class="hidden text-left md:block">
      <p v-if="off" class="mono text-[11px] text-dim"><del>{{ fa(product.oldPrice!) }}</del> <span class="text-hot">-{{ off }}%</span></p>
      <p class="mono text-lg font-extrabold">{{ fa(product.price) }}</p>
      <button class="v-btn v-btn-volt mt-2 h-9 w-full" @click="cart.add(product.id)"><Plus class="size-4" />سبد</button>
    </div>
  </article>
</template>
