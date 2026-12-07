<script setup lang="ts">
import { SmartLink, toFaDigits, useCountdown, useElementSize } from '@templates/core'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import CountdownBoxes from '@/components/ui/CountdownBoxes.vue'
import PagerDots from '@/components/ui/PagerDots.vue'
import TrianglePattern from '@/components/ui/TrianglePattern.vue'
import { notchedPath } from '@/composables/notch'
import type { HeroSplitProps } from '.'

const props = defineProps<HeroSplitProps>()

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
function pick(i: number) {
  go(i)
  restart()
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
  if (Math.abs(dx) > 40) pick(current.value + (dx > 0 ? 1 : -1)) // RTL: swipe right → next
}

/* ── banner outline: rounded rectangle with the pager's bump in the bottom edge ── */
const banner = ref<HTMLElement | null>(null)
const { width, height } = useElementSize(banner)
const scale = computed(() => Math.min(1, Math.max(0.62, width.value / 889)))
const outline = computed(() =>
  notchedPath(width.value, height.value, 30 * scale.value, {
    edge: 'bottom',
    at: width.value - 133 * scale.value,
    radius: 76 * scale.value,
    depth: 30 * scale.value,
  }),
)
const pagerStyle = computed(() => ({ right: `${133 * scale.value}px`, bottom: `${3 * scale.value}px` }))

/* ── countdown ──────────────────────────────────────────────────── */
const { parts } = useCountdown(() => props.endsAt, { cycleHours: () => 24 })
</script>

<template>
  <section class="page-container grid grid-cols-[minmax(0,1fr)] gap-6 sm:gap-8 lg:grid-cols-[minmax(0,889fr)_minmax(0,394fr)] lg:gap-[3.6%]">
    <!-- ── banner slider ──────────────────────────────────────── -->
    <div class="@container">
      <div
        class="pt-[9cqw] @min-[700px]:pt-[6.2cqw]"
        role="region"
        aria-roledescription="carousel"
        aria-label="معرفی فروشگاه"
        @mouseenter="paused = true"
        @mouseleave="paused = false"
        @focusin="paused = true"
        @focusout="paused = false"
        @touchstart.passive="onTouchStart"
        @touchend="onTouchEnd"
      >
        <div ref="banner" class="relative isolate aspect-[1.62/1] @min-[520px]:aspect-[2.35/1] @min-[700px]:aspect-[889/282]">
          <svg class="absolute inset-0 -z-10 size-full" aria-hidden="true">
            <defs>
              <radialGradient id="hero-glow" cx="0.3" cy="0.55" r="0.55">
                <stop offset="0" stop-color="#fff" stop-opacity="0.07" />
                <stop offset="1" stop-color="#fff" stop-opacity="0" />
              </radialGradient>
            </defs>
            <path :d="outline" class="fill-primary" />
            <path :d="outline" fill="url(#hero-glow)" />
          </svg>
          <TrianglePattern class="absolute start-[25%] bottom-[2%] -z-10 h-[30%] w-[20%] text-white/20 @max-[519px]:hidden" :gap="22" />

          <TransitionGroup tag="div" class="absolute inset-0" enter-active-class="transition duration-500 ease-out" enter-from-class="opacity-0" leave-active-class="absolute inset-0 transition duration-300" leave-to-class="opacity-0">
            <div
              v-for="(s, i) in slides"
              v-show="i === current"
              :key="i"
              class="absolute inset-0"
              role="group"
              aria-roledescription="slide"
              :aria-label="`${toFaDigits(i + 1)} از ${toFaDigits(count)}`"
              :aria-hidden="i !== current"
            >
              <img
                :src="s.image"
                alt=""
                class="hero-art pointer-events-none absolute end-[0.5%] bottom-[22%] w-[56%] @min-[520px]:bottom-[14%] @min-[520px]:w-[52%] @min-[700px]:end-[0%] @min-[700px]:bottom-[11%] @min-[700px]:w-[59%]"
                :loading="i === 0 ? 'eager' : 'lazy'"
              />
              <div class="absolute inset-y-0 start-0 flex w-[50%] flex-col justify-center ps-[5.5%] pb-[7%] @min-[520px]:w-[47%] @min-[700px]:ps-[4.6%]">
                <div class="border-s-[3px] border-white ps-2.5 text-white @min-[520px]:border-s-[5px] @min-[520px]:ps-4 @min-[700px]:border-s-[6px]">
                  <h2 class="text-[clamp(19px,4.3cqw,39px)] leading-[1.35] font-black whitespace-nowrap">{{ s.title }}</h2>
                  <p class="mt-1 text-[clamp(10.5px,1.85cqw,16.5px)] leading-[1.6] text-white/95">{{ s.text }}</p>
                </div>
                <SmartLink
                  :to="s.cta.href"
                  class="group mt-[clamp(14px,4cqw,36px)] ms-1 inline-flex h-[clamp(32px,4.5cqw,40px)] items-center gap-2.5 self-start rounded-full bg-accent ps-4 pe-2 text-[clamp(12px,1.6cqw,14px)] font-medium text-on-accent shadow-hot transition hover:bg-accent-deep @min-[700px]:ps-6"
                  :tabindex="i === current ? undefined : -1"
                >
                  {{ s.cta.label }}
                  <span class="grid size-[clamp(20px,2.7cqw,24px)] place-items-center rounded-full bg-white text-accent transition-transform group-hover:-translate-x-0.5">
                    <AppIcon name="arrow-left" :size="14" />
                  </span>
                </SmartLink>
              </div>
            </div>
          </TransitionGroup>

          <PagerDots class="absolute translate-x-1/2" :style="pagerStyle" :count="count" :current="current" size="sm" label="اسلایدهای بنر" @go="pick" />
        </div>
      </div>
    </div>

    <!-- ── gaming card + countdown ──────────────────────────────── -->
    <div class="grid grid-cols-[minmax(0,1fr)] gap-5 sm:gap-6 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:items-end lg:flex lg:flex-col lg:items-stretch lg:justify-between lg:gap-5">
      <div class="@container">
        <SmartLink :to="side.href" class="group relative isolate mt-[13cqw] block aspect-[394/183] rounded-panel bg-sand-deep" :aria-label="`${side.title} ${side.text}`">
          <span class="absolute inset-0 -z-10 overflow-hidden rounded-panel" aria-hidden="true">
            <TrianglePattern class="absolute start-0 bottom-0 h-[24%] w-[34%] text-accent/40" :gap="20" />
          </span>
          <img :src="side.image" alt="" class="pointer-events-none absolute end-[3%] bottom-[8%] h-[128%] w-auto max-w-none transition-transform duration-500 ease-out group-hover:-translate-y-1.5" loading="eager" />
          <span class="absolute inset-y-0 start-0 flex w-[54%] flex-col justify-center ps-[6%]">
            <span class="relative ps-3 @min-[300px]:ps-3.5">
              <span class="absolute inset-y-1 start-0 w-[5px] rounded-full bg-accent" aria-hidden="true" />
              <span class="block text-[clamp(17px,6.1cqw,25px)] leading-[1.4] font-black whitespace-nowrap text-heading">{{ side.title }}</span>
              <span class="block text-[clamp(11px,3.3cqw,13.5px)] text-ink/75">{{ side.text }}</span>
            </span>
          </span>
        </SmartLink>
      </div>

      <SmartLink :to="countdownHref" class="group flex flex-wrap items-center justify-between gap-x-4 gap-y-3 md:flex-col md:items-start lg:flex-row lg:items-center">
        <span class="leading-tight">
          <span class="block text-[16px] font-black text-heading group-hover:text-accent sm:text-[17px] xl:text-[19px]">{{ countdownTitle }}</span>
          <span class="mt-1 block text-[13px] text-ink/70 xl:text-[14px]">{{ countdownText }}</span>
        </span>
        <CountdownBoxes :parts="parts" />
      </SmartLink>
    </div>
  </section>
</template>

<style scoped>
.hero-art {
  filter: drop-shadow(0 18px 22px rgb(0 0 0 / 0.28));
}
</style>
