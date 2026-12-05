<script setup lang="ts">
import { discountPercent, formatPrice, toFaDigits, useCountdown, type Product } from '@templates/core'
import { computed, onBeforeUnmount, ref } from 'vue'
import { cartKey, useShop } from '@/composables/useShop'
import AppIcon from './AppIcon.vue'
import MixedText from './MixedText.vue'

/**
 * Product card of the design: heart and colour dots at the start, an offer timer
 * (days : hours : minutes : seconds) at the end, price with a vertical «تومان»,
 * a red basket button and, for offers, a sold / left progress bar.
 */
const props = withDefaults(defineProps<{ product: Product; elevated?: boolean; showTimer?: boolean; showProgress?: boolean }>(), {
  elevated: false,
  showTimer: true,
  showProgress: true,
})
const shop = useShop()

const href = computed(() => `/product/${props.product.slug}`)
const off = computed(() => discountPercent(props.product))
const wished = computed(() => shop.isWished(props.product.id))
const onOffer = computed(() => off.value > 0 && props.product.inStock)

const { parts } = useCountdown(() => props.product.offerEndsAt, { cycleHours: () => 72 })
const pad = (n: number) => toFaDigits(String(n).padStart(2, '0'))
const timer = computed(() => `${pad(parts.value.days)} : ${pad(parts.value.hours)} : ${pad(parts.value.minutes)} : ${pad(parts.value.seconds)}`)
const timerVisible = computed(() => props.showTimer && onOffer.value && !!props.product.offerEndsAt)

const sold = computed(() => props.product.sold ?? 0)
const left = computed(() => props.product.stock ?? 0)
const progressVisible = computed(() => props.showProgress && onOffer.value && props.product.stock !== undefined)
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
    class="group @container relative flex h-full flex-col rounded-card bg-surface p-3 transition-shadow duration-300 min-[360px]:p-4 md:p-[22px]"
    :class="elevated ? 'shadow-soft ring-1 ring-line/70 hover:shadow-card' : 'hover:shadow-float'"
  >
    <div class="flex h-6 items-center justify-between gap-2">
      <button
        type="button"
        class="-m-1.5 grid size-9 place-items-center rounded-full transition hover:bg-mist"
        :class="wished ? 'text-primary' : 'text-ink'"
        :aria-pressed="wished"
        :aria-label="wished ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'"
        @click="shop.toggleWish(product.id)"
      >
        <AppIcon :name="wished ? 'heart' : 'heart-outline'" :size="24" />
      </button>
      <span v-if="timerVisible" dir="ltr" class="text-[11px] tracking-wide text-ink-muted tabular-nums md:text-[13px]" role="timer" :aria-label="`پایان پیشنهاد: ${parts.days} روز و ${parts.hours} ساعت`">{{ timer }}</span>
    </div>

    <div class="relative mt-2">
      <RouterLink :to="href" class="block" :aria-label="product.title" tabindex="-1">
        <div class="relative aspect-[5/4]">
          <img
            :src="product.images[0]"
            :alt="product.title"
            loading="lazy"
            class="absolute inset-[4%] size-[92%] object-contain transition-transform duration-300 ease-out group-hover:scale-[1.05]"
            :class="!product.inStock && 'opacity-50 grayscale'"
          />
        </div>
      </RouterLink>
      <ul v-if="product.colors?.length" class="absolute top-[14%] start-0 flex flex-col gap-2.5" :aria-label="`رنگ‌ها: ${product.colors.map((c) => c.name).join('، ')}`">
        <li v-for="c in product.colors.slice(0, 3)" :key="c.name" class="size-3.5 rounded-full ring-1 ring-black/10 md:size-[15px]" :style="{ background: c.hex }" :title="c.name" />
      </ul>
    </div>

    <h3 class="mt-3 line-clamp-2 min-h-[3.7em] text-[13px] leading-[1.85] font-medium text-ink md:mt-4 md:text-[15px]">
      <RouterLink :to="href" class="hover:text-primary"><MixedText :text="product.title" /></RouterLink>
    </h3>

    <div class="mt-auto flex flex-wrap items-end justify-between gap-2 pt-3">
      <div v-if="!product.inStock" class="pb-2 text-[13px] font-bold text-ink-muted md:text-[14px]">ناموجود</div>
      <div v-else-if="off" class="flex items-stretch gap-1">
        <div class="flex flex-col items-start gap-0.5">
          <span class="flex items-center gap-1.5">
            <span class="rounded-full bg-primary px-1.5 py-px text-[10.5px] leading-[1.5] font-bold text-on-primary md:text-[12px]">٪{{ toFaDigits(off) }}</span>
            <del class="text-[11px] text-ink-muted md:text-[13px]">{{ formatPrice(product.compareAtPrice!) }}</del>
          </span>
          <span class="text-[14px] leading-tight font-black text-primary @min-[210px]:text-[16px] @min-[250px]:text-[20px]">{{ formatPrice(product.price) }}</span>
        </div>
        <span class="rotate-180 text-[10px] leading-none text-ink-muted [writing-mode:vertical-rl] md:text-[11px]">تومان</span>
      </div>
      <p v-else class="flex items-baseline gap-1 pb-1">
        <span class="text-[14px] font-black text-primary @min-[210px]:text-[16px] @min-[250px]:text-[20px]">{{ formatPrice(product.price) }}</span>
        <span class="text-[11px] text-ink-muted md:text-[13px]">تومان</span>
      </p>

      <button
        type="button"
        class="grid h-9 w-11 shrink-0 place-items-center rounded-control transition @min-[210px]:h-10 @min-[210px]:w-12 @min-[250px]:h-12 @min-[250px]:w-[60px]"
        :class="product.inStock ? 'bg-primary text-on-primary shadow-red hover:bg-primary-deep active:scale-95' : 'cursor-not-allowed bg-mist-strong text-ink-muted'"
        :disabled="!product.inStock"
        :aria-label="product.inStock ? `افزودن ${product.title} به سبد خرید` : 'ناموجود'"
        @click="addToCart"
      >
        <AppIcon :name="added ? 'check' : 'basket'" :size="22" />
      </button>
    </div>
    <span class="sr-only" aria-live="polite">{{ added ? 'به سبد خرید اضافه شد' : '' }}</span>

    <div v-if="progressVisible" class="mt-4 md:mt-5">
      <div class="h-1.5 overflow-hidden rounded-full bg-mist-strong" role="progressbar" :aria-valuenow="soldShare" aria-valuemin="0" aria-valuemax="100" aria-label="درصد فروش رفته">
        <div class="h-full rounded-full bg-primary" :style="{ width: `${Math.max(8, soldShare)}%` }" />
      </div>
      <div class="mt-2 flex justify-between text-[10.5px] text-ink/80 md:text-[12px]">
        <span>تعداد فروش: {{ toFaDigits(sold) }}</span>
        <span>باقیمانده: {{ toFaDigits(left) }}</span>
      </div>
    </div>
  </article>
</template>
