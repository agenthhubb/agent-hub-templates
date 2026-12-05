<script setup lang="ts">
import { formatPrice, type Product } from '@templates/core'
import { computed } from 'vue'
import { useShop } from '@/composables/useShop'
import AppIcon from './AppIcon.vue'
import SoldOutBadge from './SoldOutBadge.vue'

const props = defineProps<{ product: Product }>()
const shop = useShop()

const href = computed(() => `/product/${props.product.slug}`)
const wished = computed(() => shop.isWished(props.product.id))
const inCart = computed(() => shop.inCart(props.product.id))
</script>

<template>
  <article class="relative flex h-full flex-col rounded-card bg-surface p-2.5 shadow-card md:p-3">
    <!-- positioned by the card: the badge root has no position of its own -->
    <SoldOutBadge v-if="!product.inStock" class="absolute -top-6 -end-1.5 z-10 md:-top-8 md:-end-2" />

    <RouterLink :to="href" class="group block overflow-hidden rounded-media bg-tint-soft" :aria-label="product.title">
      <div class="grid aspect-[259/239] place-items-center">
        <img
          :src="product.images[0]"
          :alt="product.title"
          loading="lazy"
          class="w-[66%] transition-transform duration-300 ease-out group-hover:scale-[1.06]"
        />
      </div>
    </RouterLink>

    <div class="flex flex-1 flex-col px-1.5 pt-4 pb-1.5 md:px-3 md:pt-5 md:pb-3">
      <h3 class="line-clamp-2 min-h-[3.7em] max-w-[82%] text-[13px] leading-[1.85] font-semibold md:text-[15px] xl:text-[16px]">
        <RouterLink :to="href" class="hover:text-ink/75">{{ product.title }}</RouterLink>
      </h3>

      <div class="mt-auto flex flex-wrap items-end justify-between gap-x-2 gap-y-3 pt-4 md:pt-5">
        <div class="leading-none">
          <p class="flex items-baseline gap-1 whitespace-nowrap">
            <span class="text-[13px] font-extrabold md:text-[15px]">{{ formatPrice(product.price) }}</span>
            <span class="text-[10px] text-ink-muted md:text-[11px]">تومان</span>
          </p>
          <p v-if="product.compareAtPrice" class="mt-2 text-[10px] whitespace-nowrap text-ink-muted/70 line-through md:text-[12px]">
            {{ formatPrice(product.compareAtPrice) }} <span class="text-[9px] md:text-[10px]">تومان</span>
          </p>
        </div>

        <div class="flex shrink-0 gap-2 md:gap-2.5">
          <button
            type="button"
            class="grid size-9 place-items-center rounded-chip transition md:size-[42px] xl:size-[45px]"
            :class="inCart ? 'bg-primary text-on-primary' : 'bg-tint-soft text-primary-deep/45 hover:text-primary-deep/80'"
            :disabled="!product.inStock"
            :aria-pressed="inCart"
            :aria-label="inCart ? 'حذف از سبد خرید' : 'افزودن به سبد خرید'"
            @click="shop.toggleCart(product.id)"
          >
            <AppIcon :name="inCart ? 'cart' : 'cart-outline'" :size="20" />
          </button>
          <button
            type="button"
            class="grid size-9 place-items-center rounded-chip transition md:size-[42px] xl:size-[45px]"
            :class="wished ? 'bg-primary text-on-primary' : 'bg-tint-soft text-primary-deep/45 hover:text-primary-deep/80'"
            :aria-pressed="wished"
            :aria-label="wished ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'"
            @click="shop.toggleWish(product.id)"
          >
            <AppIcon :name="wished ? 'heart' : 'heart-outline'" :size="20" />
          </button>
        </div>
      </div>
    </div>
  </article>
</template>
