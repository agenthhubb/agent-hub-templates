<script setup lang="ts">
import { discountPercent, findProduct, formatPrice, roundedPath, SmartLink, toFaDigits, useCatalog, useCountdown, useElementSize } from '@templates/core'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import CountdownBoxes from '@/components/ui/CountdownBoxes.vue'
import MixedText from '@/components/ui/MixedText.vue'
import PeakDecor from '@/components/ui/PeakDecor.vue'
import type { HeroDealsProps } from '.'

const props = defineProps<HeroDealsProps>()
const catalog = useCatalog()

/* ── slider ─────────────────────────────────────────────────────── */
const current = ref(0)
const paused = ref(false)
const count = computed(() => props.slides.length)
let timer: ReturnType<typeof setInterval> | undefined
const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

function go(i: number) {
  if (!count.value) return
  current.value = (i + count.value) % count.value
}
function restart() {
  clearInterval(timer)
  if (props.autoplay > 0 && count.value > 1 && !reduced) timer = setInterval(() => !paused.value && go(current.value + 1), props.autoplay * 1000)
}
onMounted(restart)
onBeforeUnmount(() => clearInterval(timer))
watch(() => [props.autoplay, count.value], restart)
watch(count, (n) => current.value >= n && (current.value = 0))

/* swipe on touch screens */
let touchX = 0
const onTouchStart = (e: TouchEvent) => (touchX = e.touches[0]?.clientX ?? 0)
function onTouchEnd(e: TouchEvent) {
  const dx = (e.changedTouches[0]?.clientX ?? 0) - touchX
  if (Math.abs(dx) > 40) go(current.value + (dx > 0 ? 1 : -1)) // RTL: swipe right → next
}

/* ── banner outline: rounded rectangle with the pager notch at the bottom ── */
const banner = ref<HTMLElement | null>(null)
const { width, height } = useElementSize(banner)
const outline = computed(() => {
  const W = width.value
  const H = height.value
  if (!W || !H) return ''
  const R = W < 640 ? 22 : 32
  const flat = Math.min(150, W * 0.24)
  const slant = W < 640 ? 16 : 26
  const depth = W < 640 ? 14 : 22
  const cx = W / 2
  return roundedPath([
    [0, 0, R],
    [W, 0, R],
    [W, H, R],
    [cx + flat / 2 + slant, H, 12],
    [cx + flat / 2, H - depth, 12],
    [cx - flat / 2, H - depth, 12],
    [cx - flat / 2 - slant, H, 12],
    [0, H, R],
  ])
})

/* ── amazing offer card + countdown ─────────────────────────────── */
const offer = computed(() => findProduct(catalog.value, props.offerProduct))
const off = computed(() => (offer.value ? discountPercent(offer.value) : 0))
const badgeLines = computed(() => props.offerBadge.split('\n'))
const { parts } = useCountdown(() => props.endsAt, { cycleHours: () => 24 })
</script>

<template>
  <section class="page-container grid grid-cols-[minmax(0,1fr)] gap-5 sm:gap-7 lg:grid-cols-[minmax(0,1.78fr)_minmax(0,1fr)] lg:gap-10 xl:gap-12">
    <!-- banner slider -->
    <div
      ref="banner"
      class="relative isolate aspect-[2/1] overflow-hidden sm:aspect-[2.16/1] lg:aspect-auto lg:min-h-[340px] xl:min-h-[375px]"
      role="region"
      aria-roledescription="carousel"
      aria-label="پیشنهادهای ویژه"
      @mouseenter="paused = true"
      @mouseleave="paused = false"
      @focusin="paused = true"
      @focusout="paused = false"
      @touchstart.passive="onTouchStart"
      @touchend="onTouchEnd"
    >
      <svg class="absolute inset-0 -z-10 size-full" aria-hidden="true">
        <path :d="outline" class="fill-accent" />
      </svg>
      <PeakDecor class="absolute bottom-0 left-[9%] -z-10 h-[24%] w-[16%]" />

      <TransitionGroup tag="div" class="absolute inset-0" enter-active-class="transition duration-500 ease-out" enter-from-class="opacity-0 translate-y-2" leave-active-class="absolute inset-0 transition duration-300" leave-to-class="opacity-0">
        <div
          v-for="(s, i) in slides"
          v-show="i === current"
          :key="i"
          class="absolute inset-0 grid grid-cols-[1.05fr_1fr] items-center gap-2 ps-4 pe-2 pb-4 sm:ps-7 lg:ps-9 lg:pb-6 xl:ps-[34px]"
          role="group"
          aria-roledescription="slide"
          :aria-label="`${toFaDigits(i + 1)} از ${toFaDigits(count)}`"
          :aria-hidden="i !== current"
        >
          <div class="min-w-0 text-on-accent">
            <div class="border-s-[3px] border-on-accent ps-3 sm:border-s-4 sm:ps-4 lg:ps-5 xl:border-s-[5px]">
              <h2 class="text-[17px] leading-[1.6] font-black whitespace-nowrap sm:text-[24px] lg:text-[26px] xl:text-[33px]">{{ s.title }}</h2>
              <p class="mt-1 text-[10.5px] sm:mt-2 sm:text-[14px] xl:text-[18px]">{{ s.text }}</p>
            </div>
            <SmartLink
              :to="s.cta.href"
              :tabindex="i === current ? 0 : -1"
              class="mt-4 inline-flex h-8 items-center gap-2 rounded-full bg-surface px-3.5 text-[10.5px] font-medium text-ink shadow-soft transition hover:shadow-card sm:mt-6 sm:h-10 sm:px-5 sm:text-[13px] xl:mt-[30px] xl:h-[42px] xl:text-[14px]"
            >
              <AppIcon name="basket" :size="20" class="max-sm:size-4" />
              {{ s.cta.label }}
            </SmartLink>
          </div>
          <img :src="s.image" alt="" class="max-h-full w-full object-contain" :class="i === current && 'animate-float'" :loading="i === 0 ? 'eager' : 'lazy'" />
        </div>
      </TransitionGroup>

      <div v-if="count > 1" class="absolute bottom-0 left-1/2 flex h-3.5 -translate-x-1/2 items-center gap-2 sm:h-[22px] sm:gap-2.5">
        <button
          v-for="(_, i) in slides"
          :key="i"
          type="button"
          class="group grid h-full place-items-center px-0.5"
          :aria-label="`اسلاید ${toFaDigits(i + 1)}`"
          :aria-current="i === current"
          @click="go(i)"
        >
          <span class="block h-1.5 rounded-full transition-all duration-300 sm:h-[7px]" :class="i === current ? 'w-12 bg-primary-soft sm:w-20' : 'w-5 bg-smoke group-hover:bg-line-strong sm:w-[34px]'" />
        </button>
      </div>
    </div>

    <!-- amazing offer + countdown -->
    <div class="flex flex-col gap-6 lg:justify-between lg:gap-0">
      <SmartLink
        v-if="offer"
        id="amazing"
        :to="`/product/${offer.slug}`"
        class="group order-2 grid grid-cols-[1fr_auto] items-stretch gap-3 rounded-panel bg-primary p-3.5 text-on-primary transition hover:shadow-float sm:gap-5 sm:p-4 lg:order-none"
      >
        <div class="flex min-w-0 flex-col py-1.5 ps-1.5 sm:ps-3">
          <span class="relative inline-flex w-fit flex-col items-end rounded-[8px] border-[1.5px] border-on-primary px-2 pt-0.5 pb-1 leading-[1.15]">
            <span class="text-[17px] font-black sm:text-[21px]">{{ badgeLines[0] }}</span>
            <span v-if="badgeLines[1]" class="text-[11px] tracking-[0.25em] sm:text-[13px]">{{ badgeLines[1] }}</span>
            <span class="absolute -top-3 -left-3 grid size-6 place-items-center rounded-full bg-surface text-[12px] font-black text-primary" aria-hidden="true">٪</span>
          </span>
          <h3 class="mt-3 line-clamp-2 text-[14px] leading-[1.7] sm:mt-4 sm:text-[17px]"><MixedText :text="offer.title" /></h3>
          <div class="mt-auto flex items-end justify-between gap-2 pt-3">
            <div class="flex items-stretch gap-1">
              <div class="flex flex-col items-start">
                <del v-if="offer.compareAtPrice" class="text-[11px] text-on-primary/80 sm:text-[13px]">{{ formatPrice(offer.compareAtPrice) }}</del>
                <span class="text-[17px] leading-tight font-black sm:text-[21px]">{{ formatPrice(offer.price) }}</span>
              </div>
              <span class="rotate-180 text-[10px] leading-none text-on-primary/90 [writing-mode:vertical-rl] sm:text-[12px]">تومان</span>
            </div>
            <span v-if="off" class="grid size-8 place-items-center rounded-[9px] bg-surface text-[12px] font-bold text-primary sm:size-[38px] sm:text-[14px]">٪{{ toFaDigits(off) }}</span>
          </div>
        </div>
        <div class="grid w-[118px] place-items-center rounded-tile bg-surface sm:w-[167px]">
          <img :src="offer.images[0]" :alt="offer.title" class="size-[88%] object-contain transition-transform duration-300 group-hover:scale-105" />
        </div>
      </SmartLink>

      <div class="order-1 flex flex-wrap items-center justify-between gap-x-3 gap-y-3 lg:order-none lg:pb-1">
        <div>
          <p class="text-[15px] font-black whitespace-nowrap min-[400px]:text-[17px] sm:text-[20px]">{{ countdownTitle }}</p>
          <p class="mt-0.5 text-[12px] tracking-wide whitespace-nowrap text-ink/70 min-[400px]:text-[13px] sm:text-[15px]">{{ countdownText }}</p>
        </div>
        <CountdownBoxes :parts="parts" />
      </div>
    </div>
  </section>
</template>
