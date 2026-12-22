<script setup lang="ts">
import { cartKey, formatPrice, SmartLink, useCatalog, useElementSize, useProducts, useSite } from '@templates/core'
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import MixedText from '@/components/ui/MixedText.vue'
import PagerBars from '@/components/ui/PagerBars.vue'
import TailButton from '@/components/ui/TailButton.vue'
import { notchedPath } from '@/composables/notch'
import { useShop } from '@/composables/useShop'
import type { HeroShowcaseProps } from '.'

const props = defineProps<HeroShowcaseProps>()
const uid = useId()
const shop = useShop()
const catalog = useCatalog()
const { theme } = useSite()
const radiusScale = computed(() => theme.value.radius ?? 1)
const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/* ── slider ─────────────────────────────────────────────────────── */
const current = ref(0)
const paused = ref(false)
const count = computed(() => props.slides.length)
const slide = computed(() => props.slides[current.value] ?? props.slides[0])
const bullets = computed(() => (slide.value?.bullets ?? '').split('\n').map((b) => b.trim()).filter(Boolean))
let timer: ReturnType<typeof setInterval> | undefined

const go = (i: number) => count.value && (current.value = (i + count.value) % count.value)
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

let touchX = 0
const onTouchStart = (e: TouchEvent) => (touchX = e.touches[0]?.clientX ?? 0)
function onTouchEnd(e: TouchEvent) {
  const dx = (e.changedTouches[0]?.clientX ?? 0) - touchX
  if (Math.abs(dx) > 40) pick(current.value + (dx > 0 ? 1 : -1)) // RTL: swipe right → next
}

const wished = computed(() => !!slide.value?.productId && shop.isWished(slide.value.productId))
const toggleWish = () => slide.value?.productId && shop.toggleWish(slide.value.productId)

/* ── banner geometry: side notches, the circle and the curved words ─ */
const banner = ref<HTMLElement | null>(null)
const { width: W, height: H } = useElementSize(banner)
/** side by side (circle at the end, text at the start) from 600px; stacked below */
const wide = computed(() => W.value >= 600)
const geo = computed(() => {
  const w = W.value
  const h = H.value
  const R = Math.min(36, Math.max(22, w * 0.04)) * radiusScale.value
  const notch = { depth: Math.min(22, Math.max(14, w * 0.022)), half: Math.min(50, Math.max(34, w * 0.052)) }
  if (wide.value) {
    const r = Math.min(w * 0.314, h * 0.7)
    return {
      R,
      notch,
      circle: { cx: w * 0.165, cy: h / 2, r },
      arc: { r: r + Math.max(6, w * 0.01), from: -62, to: 62 },
      font: Math.max(20, w * 0.04),
      image: { x: w * 0.2, y: h / 2, h: Math.min(h * 0.68, w * 0.3) },
    }
  }
  /* stacked: the product stands inside the circle, the words arc above it */
  const r = Math.min(w * 0.62, h * 0.48)
  const imgH = Math.min(170, h * 0.34)
  return {
    R,
    notch,
    circle: { cx: w / 2, cy: h + r * 0.05, r },
    arc: { r: r + 10, from: -150, to: -30 },
    font: Math.max(16, w * 0.058),
    image: { x: w / 2, y: h - imgH / 2 - 22, h: imgH },
  }
})

const f = (v: number) => Math.round(v * 10) / 10
const outline = computed(() => {
  const w = W.value
  const h = H.value
  if (!w || !h) return ''
  const { R, notch } = geo.value
  const r = Math.min(R, w / 2, h / 2)
  const c = h / 2
  const d = notch.depth
  const n = notch.half
  return (
    `M${f(r)} 0H${f(w - r)}A${f(r)} ${f(r)} 0 0 1 ${f(w)} ${f(r)}` +
    `V${f(c - n)}C${f(w)} ${f(c - n * 0.45)} ${f(w - d)} ${f(c - n * 0.55)} ${f(w - d)} ${f(c)}C${f(w - d)} ${f(c + n * 0.55)} ${f(w)} ${f(c + n * 0.45)} ${f(w)} ${f(c + n)}` +
    `V${f(h - r)}A${f(r)} ${f(r)} 0 0 1 ${f(w - r)} ${f(h)}H${f(r)}A${f(r)} ${f(r)} 0 0 1 0 ${f(h - r)}` +
    `V${f(c + n)}C0 ${f(c + n * 0.45)} ${f(d)} ${f(c + n * 0.55)} ${f(d)} ${f(c)}C${f(d)} ${f(c - n * 0.55)} 0 ${f(c - n * 0.45)} 0 ${f(c - n)}` +
    `V${f(r)}A${f(r)} ${f(r)} 0 0 1 ${f(r)} 0Z`
  )
})
/** clockwise arc around the circle; text on it stands with its letters facing outward */
const arcPath = computed(() => {
  const { circle, arc } = geo.value
  const p = (deg: number) => [circle.cx + Math.cos((deg * Math.PI) / 180) * arc.r, circle.cy + Math.sin((deg * Math.PI) / 180) * arc.r]
  const [x1, y1] = p(arc.from)
  const [x2, y2] = p(arc.to)
  return `M${f(x1!)} ${f(y1!)}A${f(arc.r)} ${f(arc.r)} 0 0 1 ${f(x2!)} ${f(y2!)}`
})
const imageStyle = computed(() => {
  const { image } = geo.value
  return { left: `${image.x}px`, top: `${image.y}px`, height: `${image.h}px`, width: `${image.h}px` }
})
const arrowStyle = computed(() => ({ width: `${geo.value.notch.depth + 12}px` }))

/* ── side card ──────────────────────────────────────────────────── */
const spot = useProducts(() => props.spotlight)
const spotIndex = ref(0)
const product = computed(() => spot.value[spotIndex.value] ?? spot.value[0] ?? null)
watch(spot, (list) => spotIndex.value >= list.length && (spotIndex.value = 0))
const chip = computed(() => catalog.value.categories.find((c) => c.id === product.value?.categoryId)?.title ?? '')
const isNew = computed(() => !!product.value?.tags?.includes('new'))
const spotWished = computed(() => !!product.value && shop.isWished(product.value.id))

const added = ref(false)
let addedTimer: ReturnType<typeof setTimeout> | undefined
function buy() {
  const p = product.value
  if (!p?.inStock) return
  const key = cartKey(p.id, p.colors?.[0]?.name)
  shop.setQuantity(key, shop.quantity(key) + 1)
  added.value = true
  clearTimeout(addedTimer)
  addedTimer = setTimeout(() => (added.value = false), 1600)
}
onBeforeUnmount(() => clearTimeout(addedTimer))

const card = ref<HTMLElement | null>(null)
const { width: CW, height: CH } = useElementSize(card)
const cardPath = computed(() => notchedPath(CW.value, CH.value, 34 * radiusScale.value, { edge: 'bottom', at: CW.value / 2, radius: 60, depth: 25 }))
</script>

<template>
  <section class="page-container">
    <div class="grid gap-5 lg:grid-cols-[minmax(0,911fr)_minmax(0,374fr)] lg:gap-[1.625rem]">
      <!-- ── slider ─────────────────────────────────────────────── -->
      <div
        ref="banner"
        class="relative isolate h-[33rem] min-[480px]:h-[34rem] sm:h-[23.75rem] lg:h-[clamp(21.5rem,calc((100vw-6.625rem)*0.3261),26.1875rem)]"
        role="region"
        aria-roledescription="carousel"
        aria-label="محصولات ویژه"
        @mouseenter="paused = true"
        @mouseleave="paused = false"
        @focusin="paused = true"
        @focusout="paused = false"
        @touchstart.passive="onTouchStart"
        @touchend.passive="onTouchEnd"
      >
        <svg v-if="outline" class="pointer-events-none absolute inset-0 -z-10 size-full" aria-hidden="true">
          <defs>
            <clipPath :id="`${uid}-clip`"><path :d="outline" /></clipPath>
            <path :id="`${uid}-arc`" :d="arcPath" fill="none" />
          </defs>
          <path :d="outline" class="fill-mint" />
          <g :clip-path="`url(#${uid}-clip)`">
            <circle :cx="geo.circle.cx" :cy="geo.circle.cy" :r="geo.circle.r" class="fill-mint-deep" />
            <text class="hero-watermark latin-digits" :font-size="geo.font" dy="0.36em">
              <textPath :href="`#${uid}-arc`" startOffset="50%" text-anchor="middle">{{ slide?.watermark }}</textPath>
            </text>
          </g>
        </svg>

        <!-- product -->
        <Transition name="hero-img">
          <img
            v-if="slide"
            :key="`img-${current}`"
            :src="slide.image"
            alt=""
            class="hero-product pointer-events-none absolute max-w-none -translate-x-1/2 -translate-y-1/2 object-contain drop-shadow-[0_22px_24px_rgb(10_40_25/0.18)]"
            :style="imageStyle"
          />
        </Transition>

        <!-- copy -->
        <Transition name="hero-copy" mode="out-in">
          <div
            v-if="slide"
            :key="`copy-${current}`"
            class="absolute flex flex-col items-start"
            :class="wide ? 'inset-y-0 start-[max(4.25rem,8%)] w-[44%] justify-center' : 'inset-x-12 top-10 min-[480px]:inset-x-14 min-[480px]:top-12'"
            :aria-live="paused ? 'polite' : 'off'"
          >
            <h2 class="text-[21px] leading-[1.55] font-black text-heading min-[480px]:text-[24px] lg:text-[clamp(1.375rem,2.05vw,1.85rem)]">
              <SmartLink :to="slide.cta.href" class="transition hover:text-primary-deep">{{ slide.title }}</SmartLink>
            </h2>
            <ul class="mt-3 space-y-1.5 text-[12.5px] leading-[1.9] text-ink/80 md:mt-4 lg:text-[13.5px] xl:text-[14px]">
              <li v-for="b in bullets" :key="b" class="flex items-center gap-2.5"><span class="size-[5px] shrink-0 rounded-full bg-ink/70" aria-hidden="true" /><MixedText :text="b" /></li>
            </ul>
            <div class="mt-5 flex items-center gap-2.5 md:mt-6 lg:mt-7">
              <TailButton :label="slide.cta.label" :href="slide.cta.href" />
              <button
                v-if="slide.productId"
                type="button"
                class="grid size-9 place-items-center rounded-full bg-accent text-on-accent transition hover:bg-accent-deep md:size-10"
                :aria-pressed="wished"
                :aria-label="wished ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'"
                @click="toggleWish"
              >
                <AppIcon :name="wished ? 'heart' : 'heart-outline'" :size="18" :class="wished && 'text-primary'" />
              </button>
            </div>
          </div>
        </Transition>

        <!-- arrows sit in the notches; in RTL the left one moves forward -->
        <template v-if="count > 1">
          <button type="button" class="absolute inset-y-[calc(50%-1.75rem)] right-0 grid place-items-center text-ink transition hover:text-primary" :style="arrowStyle" aria-label="اسلاید قبلی" @click="pick(current - 1)">
            <AppIcon name="chevron-right" :size="17" class="translate-x-[3px]" />
          </button>
          <button type="button" class="absolute inset-y-[calc(50%-1.75rem)] left-0 grid place-items-center text-ink transition hover:text-primary" :style="arrowStyle" aria-label="اسلاید بعدی" @click="pick(current + 1)">
            <AppIcon name="chevron-left" :size="17" class="-translate-x-[3px]" />
          </button>
        </template>
      </div>

      <!-- ── side card ──────────────────────────────────────────── -->
      <div v-if="product" ref="card" class="relative isolate flex min-h-[23rem] flex-col px-5 pt-5 pb-9 sm:px-6 lg:min-h-0 lg:pb-10">
        <svg v-if="cardPath" class="pointer-events-none absolute inset-0 -z-10 size-full" aria-hidden="true"><path :d="cardPath" class="fill-mist" /></svg>
        <Transition name="hero-copy" mode="out-in">
          <div :key="product.id" class="flex flex-1 flex-col">
            <div class="flex items-start justify-between gap-3">
              <RouterLink :to="`/shop/${catalog.categories.find((c) => c.id === product!.categoryId)?.slug ?? ''}`" class="truncate rounded-full bg-surface px-3.5 py-1.5 text-[11px] text-ink/85 shadow-[0_1px_0_var(--t5-line)] transition hover:text-primary md:text-[11.5px]">{{ chip }}</RouterLink>
              <span v-if="isNew" class="grid h-[46px] w-[26px] shrink-0 place-items-center rounded-full bg-mint text-[11px] font-bold text-badge [writing-mode:vertical-rl]">{{ newLabel }}</span>
            </div>
            <RouterLink :to="`/product/${product.slug}`" class="relative mx-auto mt-1 block aspect-square w-[min(66%,13.5rem)] lg:w-[min(62%,13rem)]" tabindex="-1" :aria-label="product.title">
              <img :src="product.images[0]" :alt="product.title" class="absolute inset-0 size-full object-contain" />
            </RouterLink>
            <h3 class="mt-2 text-center text-[15px] leading-[1.8] font-bold text-heading md:text-[16px]">
              <RouterLink :to="`/product/${product.slug}`" class="transition hover:text-primary"><MixedText :text="product.title" /></RouterLink>
            </h3>
            <div class="mt-auto flex h-12 items-center gap-1 rounded-tile bg-surface ps-2 pe-3 pt-0 md:h-[50px]">
              <button
                type="button"
                class="grid size-9 shrink-0 place-items-center rounded-full transition hover:bg-mist"
                :class="spotWished ? 'text-primary' : 'text-ink/75'"
                :aria-pressed="spotWished"
                :aria-label="spotWished ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'"
                @click="shop.toggleWish(product.id)"
              >
                <AppIcon :name="spotWished ? 'heart' : 'heart-outline'" :size="19" />
              </button>
              <button
                type="button"
                class="flex h-9 items-center gap-1.5 rounded-full px-2.5 text-[13px] transition hover:bg-mist hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
                :disabled="!product.inStock"
                :aria-label="product.inStock ? `افزودن ${product.title} به سبد خرید` : 'ناموجود'"
                @click="buy"
              >
                <AppIcon :name="added ? 'check' : 'bag'" :size="18" :class="added && 'text-primary'" />
                {{ added ? 'افزوده شد' : product.inStock ? buyLabel : 'ناموجود' }}
              </button>
              <div class="ms-auto flex items-center gap-1">
                <div class="flex flex-col items-end">
                  <span class="text-[15px] leading-tight font-black text-ink md:text-[16px]">{{ formatPrice(product.price) }}</span>
                  <del v-if="product.compareAtPrice" class="text-[10.5px] leading-tight text-smoke">{{ formatPrice(product.compareAtPrice) }}</del>
                </div>
                <span class="rotate-180 text-[10px] leading-none text-smoke [writing-mode:vertical-rl]">تومان</span>
              </div>
              <span class="sr-only" aria-live="polite">{{ added ? 'به سبد خرید اضافه شد' : '' }}</span>
            </div>
          </div>
        </Transition>
        <PagerBars class="absolute inset-x-0 bottom-0" :count="spot.length" :current="spotIndex" label="محصولات ویژه" @go="spotIndex = $event" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-watermark {
  fill: color-mix(in srgb, var(--t5-mint-deep) 84%, var(--theme-ink));
  opacity: 0.55;
  font-weight: 600;
  letter-spacing: 0.02em;
}
.hero-product {
  will-change: opacity, transform;
}
.hero-img-enter-active,
.hero-img-leave-active {
  transition:
    opacity 0.45s ease,
    scale 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.hero-img-enter-from,
.hero-img-leave-to {
  opacity: 0;
  scale: 0.94;
}
.hero-copy-enter-active,
.hero-copy-leave-active {
  transition:
    opacity 0.25s ease,
    translate 0.25s ease;
}
.hero-copy-enter-from {
  opacity: 0;
  translate: 0 8px;
}
.hero-copy-leave-to {
  opacity: 0;
}
@media (prefers-reduced-motion: reduce) {
  .hero-img-enter-active,
  .hero-img-leave-active,
  .hero-copy-enter-active,
  .hero-copy-leave-active {
    transition: none;
  }
}
</style>
