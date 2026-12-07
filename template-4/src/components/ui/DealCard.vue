<script setup lang="ts">
import { discountPercent, formatPrice, toFaDigits, useCountdown, type Product } from '@templates/core'
import { computed, onBeforeUnmount, ref } from 'vue'
import { cartKey, useShop } from '@/composables/useShop'
import AppIcon from './AppIcon.vue'
import MixedText from './MixedText.vue'

/**
 * Horizontal card of the discount panel: framed thumbnail at the start, title,
 * price and the basket button; under it a grey strip with «فروش ویژه» and the
 * offer clock (days : hours : minutes : seconds) over a red rule.
 */
const props = withDefaults(defineProps<{ product: Product; label?: string }>(), { label: 'فروش ویژه' })
const shop = useShop()

const href = computed(() => `/product/${props.product.slug}`)
const off = computed(() => discountPercent(props.product))
const { parts } = useCountdown(() => props.product.offerEndsAt, { cycleHours: () => 72 })
const pad = (n: number) => toFaDigits(String(n).padStart(2, '0'))
const clock = computed(() => `${pad(parts.value.days)} : ${pad(parts.value.hours)} : ${pad(parts.value.minutes)} : ${pad(parts.value.seconds)}`)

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
  <article class="group @container relative flex h-full flex-col overflow-hidden rounded-card bg-surface shadow-card">
    <div class="flex flex-1 gap-3 p-3.5 md:gap-4 md:p-5">
      <RouterLink :to="href" class="grid size-[88px] shrink-0 place-items-center rounded-tile border border-line bg-surface @min-[340px]:size-[109px]" tabindex="-1" :aria-label="product.title">
        <img :src="product.images[0]" :alt="product.title" loading="lazy" class="size-[86%] object-contain transition-transform duration-300 group-hover:scale-105" />
      </RouterLink>
      <div class="flex min-w-0 flex-1 flex-col">
        <h3 class="line-clamp-2 text-[13px] leading-[1.75] text-ink md:text-[15px]">
          <RouterLink :to="href" class="hover:text-heading"><MixedText :text="product.title" /></RouterLink>
        </h3>
        <div class="mt-auto flex items-end justify-between gap-2 pt-2">
          <div class="flex items-stretch gap-1">
            <div class="flex flex-col items-start gap-0.5">
              <span v-if="off" class="flex items-center gap-1.5">
                <span class="rounded-full bg-accent px-1.5 py-px text-[10.5px] leading-[1.5] font-bold text-on-accent md:text-[12px]">٪{{ toFaDigits(off) }}</span>
                <del class="text-[11px] text-ink-muted md:text-[12.5px]">{{ formatPrice(product.compareAtPrice!) }}</del>
              </span>
              <span class="text-[15px] leading-tight font-black text-ink md:text-[18px]">{{ formatPrice(product.price) }}</span>
            </div>
            <span class="rotate-180 text-[10px] leading-none text-ink-muted [writing-mode:vertical-rl] md:text-[11px]">تومان</span>
          </div>
          <button
            type="button"
            class="grid size-11 shrink-0 place-items-center rounded-control transition md:size-12"
            :class="product.inStock ? 'bg-primary text-on-primary shadow-glow hover:bg-primary-bright active:scale-95' : 'cursor-not-allowed bg-mist-strong text-ink-muted'"
            :disabled="!product.inStock"
            :aria-label="product.inStock ? `افزودن ${product.title} به سبد خرید` : 'ناموجود'"
            @click="addToCart"
          >
            <AppIcon :name="added ? 'check' : 'basket'" :size="22" />
          </button>
        </div>
      </div>
    </div>
    <div class="bg-mist-strong/70 px-4 pt-2.5 pb-3 md:px-6 md:pt-3">
      <div class="flex items-center justify-between gap-2 text-[12px] font-bold text-sale md:text-[14px]">
        <span>{{ label }}</span>
        <span dir="ltr" class="tabular-nums" role="timer" :aria-label="`پایان پیشنهاد: ${parts.days} روز و ${parts.hours} ساعت`">{{ clock }}</span>
      </div>
      <span class="mt-2 block h-1 rounded-full bg-sale" aria-hidden="true" />
    </div>
    <span class="sr-only" aria-live="polite">{{ added ? 'به سبد خرید اضافه شد' : '' }}</span>
  </article>
</template>
