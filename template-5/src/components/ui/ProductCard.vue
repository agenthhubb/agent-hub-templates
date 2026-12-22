<script setup lang="ts">
import { discountPercent, formatPrice, toFaDigits, useCatalog, type Product } from '@templates/core'
import { computed } from 'vue'
import { useShop } from '@/composables/useShop'
import AppIcon from './AppIcon.vue'
import MixedText from './MixedText.vue'

/**
 * Product card of the design: a white card with the picture, the title on one
 * line with a heart at its end, then a mint discount badge (or the brand in a
 * grey chip) facing the price — the struck price under it and a vertical «تومان».
 * `badge: 'auto'` shows the discount when there is one, otherwise the brand.
 */
const props = withDefaults(defineProps<{ product: Product; badge?: 'auto' | 'discount' | 'brand'; elevated?: boolean }>(), { badge: 'auto', elevated: false })
const shop = useShop()
const catalog = useCatalog()

const href = computed(() => `/product/${props.product.slug}`)
const off = computed(() => discountPercent(props.product))
const wished = computed(() => shop.isWished(props.product.id))
const brand = computed(() => catalog.value.brands.find((b) => b.id === props.product.brandId)?.name)
const chip = computed<'discount' | 'brand' | null>(() => {
  if (props.badge === 'brand') return brand.value ? 'brand' : off.value ? 'discount' : null
  if (off.value) return 'discount'
  return props.badge === 'auto' && brand.value ? 'brand' : null
})
</script>

<template>
  <article
    class="group @container relative flex h-full flex-col rounded-card bg-surface px-4 pt-4 pb-4 transition-shadow duration-300 md:px-5 md:pt-5 md:pb-[1.35rem]"
    :class="elevated ? 'ring-1 ring-line hover:shadow-card' : 'hover:shadow-card'"
  >
    <RouterLink :to="href" class="block" tabindex="-1" :aria-label="product.title">
      <div class="relative aspect-[1.08/1]">
        <img
          :src="product.images[0]"
          :alt="product.title"
          loading="lazy"
          class="absolute inset-0 size-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          :class="!product.inStock && 'opacity-50 grayscale'"
        />
        <span v-if="!product.inStock" class="absolute top-0 start-0 rounded-full bg-mist-strong px-2.5 py-1 text-[11px] font-bold text-ink-muted">ناموجود</span>
      </div>
    </RouterLink>

    <div class="mt-3.5 flex items-center gap-2 md:mt-5">
      <h3 class="min-w-0 flex-1 truncate text-[13px] leading-[1.9] font-medium text-ink md:text-[15px]">
        <RouterLink :to="href" class="transition hover:text-primary"><MixedText :text="product.title" /></RouterLink>
      </h3>
      <button
        type="button"
        class="-me-1.5 grid size-8 shrink-0 place-items-center rounded-full transition hover:bg-mist"
        :class="wished ? 'text-primary' : 'text-ink/75'"
        :aria-pressed="wished"
        :aria-label="wished ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'"
        @click="shop.toggleWish(product.id)"
      >
        <AppIcon :name="wished ? 'heart' : 'heart-outline'" :size="19" />
      </button>
    </div>

    <div class="mt-auto flex items-center justify-between gap-2 pt-2.5 md:pt-3.5">
      <span
        v-if="chip === 'discount'"
        class="grid h-7 min-w-[3.25rem] place-items-center rounded-full bg-mint px-3 text-[12px] font-bold text-badge md:h-[30px] md:min-w-[3.75rem] md:text-[13px]"
        >{{ toFaDigits(off) }}%</span
      >
      <span v-else-if="chip === 'brand'" class="grid h-7 place-items-center truncate rounded-full bg-mist-strong px-3 text-[11px] text-badge md:h-[30px] md:px-4 md:text-[12px]">{{ brand }}</span>
      <span v-else />

      <div class="flex items-center gap-1">
        <div class="flex flex-col items-end">
          <span class="text-[14px] leading-tight font-black text-ink @min-[200px]:text-[15.5px] @min-[240px]:text-[17px]">{{ formatPrice(product.price) }}</span>
          <del v-if="off" class="text-[10.5px] leading-tight text-smoke md:text-[11px]">{{ formatPrice(product.compareAtPrice!) }}</del>
        </div>
        <span class="rotate-180 text-[10px] leading-none text-smoke [writing-mode:vertical-rl] md:text-[11px]">تومان</span>
      </div>
    </div>
  </article>
</template>
