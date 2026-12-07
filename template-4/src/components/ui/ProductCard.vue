<script setup lang="ts">
import { discountPercent, formatPrice, toFaDigits, type Product } from '@templates/core'
import { computed, onBeforeUnmount, ref } from 'vue'
import { cartKey, useShop } from '@/composables/useShop'
import AppIcon from './AppIcon.vue'
import MixedText from './MixedText.vue'

/**
 * Product card of the design: a large image, the title over a hairline, sold /
 * left counts with an orange progress bar, then the price (orange % badge, struck
 * price, vertical «تومان») and a deep-green basket button.
 * `elevated`: hairline frame + soft shadow (cards on the page canvas);
 * `showWish`: a heart toggle in the corner (shop listing, wishlist).
 */
const props = withDefaults(defineProps<{ product: Product; elevated?: boolean; showWish?: boolean; showProgress?: boolean }>(), {
  elevated: false,
  showWish: false,
  showProgress: true,
})
const shop = useShop()

const href = computed(() => `/product/${props.product.slug}`)
const off = computed(() => discountPercent(props.product))
const wished = computed(() => shop.isWished(props.product.id))

const sold = computed(() => props.product.sold ?? 0)
const left = computed(() => props.product.stock ?? 0)
const progressVisible = computed(() => props.showProgress && props.product.inStock && props.product.stock !== undefined)
const soldShare = computed(() => (sold.value + left.value ? Math.round((sold.value / (sold.value + left.value)) * 100) : 0))

/* basket button: adds one (the first colour when there are colours) and confirms for a moment */
const added = ref(false)
let addedTimer: ReturnType<typeof setTimeout> | undefined
function addToCart() {
  if (!props.product.inStock) return
  const key = cartKey(props.product.id, props.product.colors?.[0]?.name)
  shop.setQuantity(key, shop.quantity(key) + 1)
  added.value = true
  clearTimeout(addedTimer)
  addedTimer = setTimeout(() => (added.value = false), 1600)
}
onBeforeUnmount(() => clearTimeout(addedTimer))
</script>

<template>
  <article
    class="group @container relative flex h-full flex-col rounded-card bg-surface p-3.5 transition-shadow duration-300 min-[360px]:p-4 md:p-5"
    :class="elevated ? 'shadow-soft ring-1 ring-line hover:shadow-card' : 'shadow-soft hover:shadow-float'"
  >
    <button
      v-if="showWish"
      type="button"
      class="absolute top-2.5 left-2.5 z-10 grid size-9 place-items-center rounded-full bg-surface/90 transition hover:bg-mist"
      :class="wished ? 'text-accent' : 'text-ink/60'"
      :aria-pressed="wished"
      :aria-label="wished ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'"
      @click="shop.toggleWish(product.id)"
    >
      <AppIcon :name="wished ? 'heart' : 'heart-outline'" :size="21" />
    </button>

    <RouterLink :to="href" class="block" :aria-label="product.title" tabindex="-1">
      <div class="relative aspect-[1.15/1]">
        <img
          :src="product.images[0]"
          :alt="product.title"
          loading="lazy"
          class="absolute inset-[3%] size-[94%] object-contain transition-transform duration-300 ease-out group-hover:scale-[1.05]"
          :class="!product.inStock && 'opacity-50 grayscale'"
        />
      </div>
    </RouterLink>

    <h3 class="mt-3 line-clamp-2 min-h-[3.5em] text-[13px] leading-[1.75] font-medium text-ink md:mt-4 md:text-[16px]">
      <RouterLink :to="href" class="hover:text-heading"><MixedText :text="product.title" /></RouterLink>
    </h3>
    <span class="mt-3 block h-px bg-line md:mt-4" aria-hidden="true" />

    <div v-if="progressVisible" class="mt-3 md:mt-3.5">
      <div class="flex justify-between gap-2 text-[10.5px] text-ink-muted md:text-[12.5px]">
        <span>فروخته شده: {{ toFaDigits(sold) }}</span>
        <span>باقیمانده: {{ toFaDigits(left) }}</span>
      </div>
      <div class="mt-2 h-[5px] overflow-hidden rounded-full bg-mist-strong" role="progressbar" :aria-valuenow="soldShare" aria-valuemin="0" aria-valuemax="100" aria-label="درصد فروش رفته">
        <div class="h-full rounded-full bg-accent" :style="{ width: `${Math.max(8, soldShare)}%` }" />
      </div>
    </div>

    <div class="mt-auto flex flex-wrap items-end justify-between gap-2 pt-3.5 md:pt-4">
      <div v-if="!product.inStock" class="pb-2 text-[13px] font-bold text-ink-muted md:text-[14px]">ناموجود</div>
      <div v-else class="flex items-stretch gap-1">
        <div class="flex flex-col items-start gap-0.5">
          <span v-if="off" class="flex items-center gap-1.5">
            <span class="rounded-full bg-accent px-1.5 py-px text-[10.5px] leading-[1.5] font-bold text-on-accent md:text-[12px]">٪{{ toFaDigits(off) }}</span>
            <del class="text-[11px] text-ink-muted md:text-[13px]">{{ formatPrice(product.compareAtPrice!) }}</del>
          </span>
          <span class="text-[14px] leading-tight font-black text-ink @min-[210px]:text-[16px] @min-[250px]:text-[18px]">{{ formatPrice(product.price) }}</span>
        </div>
        <span class="rotate-180 text-[10px] leading-none text-ink-muted [writing-mode:vertical-rl] md:text-[11px]">تومان</span>
      </div>

      <button
        type="button"
        class="grid size-10 shrink-0 place-items-center rounded-control transition @min-[210px]:size-11 @min-[250px]:size-12"
        :class="product.inStock ? 'bg-primary text-on-primary shadow-glow hover:bg-primary-bright active:scale-95' : 'cursor-not-allowed bg-mist-strong text-ink-muted'"
        :disabled="!product.inStock"
        :aria-label="product.inStock ? `افزودن ${product.title} به سبد خرید` : 'ناموجود'"
        @click="addToCart"
      >
        <AppIcon :name="added ? 'check' : 'basket'" :size="22" />
      </button>
    </div>
    <span class="sr-only" aria-live="polite">{{ added ? 'به سبد خرید اضافه شد' : '' }}</span>
  </article>
</template>
