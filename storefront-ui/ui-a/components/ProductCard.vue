<script setup lang="ts">
import { Heart, GitCompareArrows, Plus, Star, Check } from 'lucide-vue-next'
const props = defineProps<{ product: Product; showTimer?: boolean }>()
const wish = useWishlist()
const compare = useCompare()
const cart = useCart()
const off = computed(() => discountPercent(props.product.price, props.product.oldPrice))
const inCart = computed(() => cart.qtyOf(props.product.id) > 0)
</script>

<template>
  <article class="group card relative flex h-full flex-col overflow-hidden p-3 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/5">
    <div class="relative overflow-hidden rounded-2xl bg-page">
      <NuxtLink :to="`/product/${product.slug}`" class="block aspect-square">
        <img :src="product.image" :alt="product.title" class="size-full object-cover transition duration-500 group-hover:scale-105" loading="lazy">
      </NuxtLink>
      <div class="absolute right-2 top-2 flex flex-col gap-1.5">
        <span v-if="product.tags.includes('special')" class="badge bg-brand-500 text-white">فروش ویژه</span>
        <span v-else-if="product.tags.includes('new')" class="badge bg-ink text-page">جدید</span>
      </div>
      <div class="absolute left-2 top-2 flex flex-col gap-1.5 opacity-100 transition md:translate-x-[-6px] md:opacity-0 md:group-hover:translate-x-0 md:group-hover:opacity-100">
        <ClientOnly>
          <button class="grid size-9 place-items-center rounded-xl bg-card/90 backdrop-blur" :aria-label="wish.has(product.id) ? 'حذف از علاقه‌مندی' : 'افزودن به علاقه‌مندی'" @click="wish.toggle(product.id)">
            <Heart class="size-[18px]" :class="wish.has(product.id) ? 'fill-brand-500 text-brand-500' : ''" />
          </button>
          <button class="grid size-9 place-items-center rounded-xl bg-card/90 backdrop-blur" aria-label="مقایسه" @click="compare.toggle(product.id)">
            <GitCompareArrows class="size-[18px]" :class="compare.has(product.id) ? 'text-brand-500' : ''" />
          </button>
        </ClientOnly>
      </div>
      <div v-if="product.colors.length > 1" class="absolute bottom-2 right-2 flex -space-x-1 space-x-reverse">
        <span v-for="c in product.colors" :key="c.hex" class="size-3.5 rounded-full border-2 border-card" :style="{ background: c.hex }" :title="c.name" />
      </div>
    </div>

    <div class="flex flex-1 flex-col px-1 pt-3">
      <div class="mb-1.5 flex items-center justify-between text-[11px] text-muted">
        <span>{{ getBrand(product.brand)?.title }}</span>
        <span class="flex items-center gap-1"><Star class="size-3.5 fill-amber-400 text-amber-400" /> {{ fa(product.rating) }}</span>
      </div>
      <NuxtLink :to="`/product/${product.slug}`" class="line-clamp-2 min-h-[2.75rem] text-[13px] font-medium leading-[1.4rem] hover:text-brand-600">{{ product.title }}</NuxtLink>

      <div v-if="showTimer" class="mt-3">
        <div class="h-1.5 overflow-hidden rounded-full bg-page"><div class="h-full rounded-full bg-gradient-to-l from-brand-400 to-brand-600" :style="{ width: product.soldPercent + '%' }" /></div>
        <p class="mt-1 text-[11px] text-muted">{{ fa(product.soldPercent) }}٪ فروخته شده</p>
      </div>

      <div class="mt-auto flex items-end justify-between gap-2 pt-3">
        <ClientOnly>
          <button
            class="grid size-10 shrink-0 place-items-center rounded-xl transition"
            :class="inCart ? 'bg-emerald-500 text-white' : 'bg-ink text-page hover:bg-brand-500 hover:text-white'"
            :aria-label="inCart ? 'در سبد خرید' : 'افزودن به سبد'"
            @click="cart.add(product.id)"
          >
            <Check v-if="inCart" class="size-5" /><Plus v-else class="size-5" />
          </button>
          <template #fallback><span class="size-10 rounded-xl bg-ink" /></template>
        </ClientOnly>
        <div class="flex flex-col items-end">
          <div v-if="off" class="flex items-center gap-1.5">
            <del class="text-[11px] text-muted">{{ fa(product.oldPrice!) }}</del>
            <span class="badge bg-brand-500 text-white">{{ fa(off) }}٪</span>
          </div>
          <p class="text-[15px] font-extrabold">{{ fa(product.price) }} <span class="text-[10px] font-medium text-muted">تومان</span></p>
        </div>
      </div>
    </div>
  </article>
</template>
