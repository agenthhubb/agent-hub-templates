<script setup lang="ts">
import { discountPercent, formatPrice, toFaDigits, useCatalog, type Product } from '@templates/core'
import { computed } from 'vue'
import { useShop } from '@/composables/useShop'
import AppIcon from './AppIcon.vue'

const props = defineProps<{ product: Product }>()
const catalog = useCatalog()
const shop = useShop()

const href = computed(() => `/product/${props.product.slug}`)
const off = computed(() => discountPercent(props.product))
const category = computed(() => catalog.value.categories.find((c) => c.id === props.product.categoryId)?.title)
const wished = computed(() => shop.isWished(props.product.id))
</script>

<template>
  <article class="group relative flex h-full flex-col rounded-card border border-line bg-surface p-3 transition-shadow duration-300 hover:shadow-card md:p-4">
    <span v-if="off" class="absolute top-3 left-3 z-10 rounded-full bg-mist-strong px-3 py-1 text-[11px] font-extrabold md:top-4 md:left-4 md:px-3.5 md:text-[12px]">
      ٪{{ toFaDigits(off) }}
    </span>
    <button
      type="button"
      class="absolute top-3 right-3 z-10 grid size-8 place-items-center rounded-full bg-surface/90 transition md:top-4 md:right-4 md:size-9"
      :class="wished ? 'text-primary opacity-100' : 'text-ink-muted opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:text-primary [@media(hover:none)]:opacity-100'"
      :aria-pressed="wished"
      :aria-label="wished ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'"
      @click="shop.toggleWish(product.id)"
    >
      <AppIcon :name="wished ? 'heart' : 'heart-outline'" :size="18" />
    </button>

    <RouterLink :to="href" class="block overflow-hidden rounded-chip" :aria-label="product.title" tabindex="-1">
      <div class="relative aspect-[5/4]">
        <img
          :src="product.images[0]"
          :alt="product.title"
          loading="lazy"
          class="absolute inset-[9%] size-[82%] object-contain transition-transform duration-300 ease-out group-hover:scale-[1.05]"
          :class="!product.inStock && 'opacity-50 grayscale'"
        />
      </div>
    </RouterLink>

    <div class="flex flex-1 flex-col pt-3 md:px-1">
      <h3 class="line-clamp-2 min-h-[3.6em] text-[12.5px] leading-[1.8] font-medium md:text-[14px]">
        <RouterLink :to="href" class="hover:text-primary">{{ product.title }}</RouterLink>
      </h3>
      <div class="mt-auto pt-3">
        <span v-if="category" class="inline-block rounded-full bg-primary-pale px-3.5 py-1 text-[10.5px] font-medium text-primary-deep md:px-4 md:text-[11px]">{{ category }}</span>
        <p class="mt-3 flex items-baseline gap-1 text-[13px] font-black md:text-[15px]">
          <template v-if="product.inStock">
            {{ formatPrice(product.price) }} <span class="text-[11px] font-bold md:text-[12px]">تومان</span>
          </template>
          <span v-else class="text-[13px] font-bold text-ink-muted">ناموجود</span>
        </p>
      </div>
    </div>
  </article>
</template>
