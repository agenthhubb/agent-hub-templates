<script setup lang="ts">
import { RichText, roundedPath, SmartLink, toFaDigits, useElementSize } from '@templates/core'
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { HeroSliderProps } from '.'

const props = defineProps<HeroSliderProps>()
const uid = useId()
const index = ref(0)
const hovering = ref(false)
const box = ref<HTMLElement | null>(null)
const { width, height } = useElementSize(box)
let timer: ReturnType<typeof setInterval> | undefined

const count = computed(() => props.slides.length)
const slide = computed(() => props.slides[index.value] ?? props.slides[0])
const wide = computed(() => width.value >= 1024)

/**
 * Panel outline: slanted left edge, notch at the top for the vertical pager.
 * Recomputed from the element's size, so corners stay round at every width.
 */
const path = computed(() => {
  const W = width.value
  const H = height.value
  if (!W || !H) return ''
  const R = Math.min(48, H * 0.14)
  const slant = wide.value ? Math.min(W * 0.17, H * 0.55) : 0
  const nx = wide.value ? W * 0.47 : W / 2
  const depth = wide.value ? 62 : 34
  const top = wide.value ? 56 : 40
  const bottom = wide.value ? 25 : 20
  return roundedPath([
    [slant, 0, R],
    [nx - top, 0, 22],
    [nx - bottom, depth, 22],
    [nx + bottom, depth, 22],
    [nx + top, 0, 22],
    [W, 0, R],
    [W, H, R],
    [0, H, R],
  ])
})

function go(i: number) {
  index.value = (i + count.value) % count.value
  restart()
}
function restart() {
  clearInterval(timer)
  if (props.autoplay > 0 && count.value > 1)
    timer = setInterval(() => {
      if (!hovering.value && !document.hidden) index.value = (index.value + 1) % count.value
    }, props.autoplay * 1000)
}
onMounted(restart)
onBeforeUnmount(() => clearInterval(timer))
watch(() => [props.autoplay, count.value], restart)
watch(count, (n) => {
  if (index.value >= n) index.value = 0
})
</script>

<template>
  <section class="page-container" aria-roledescription="carousel" aria-label="پیشنهادهای ویژه" @mouseenter="hovering = true" @mouseleave="hovering = false" @focusin="hovering = true" @focusout="hovering = false">
    <div ref="box" class="relative isolate mt-10 min-h-[440px] md:mt-12 lg:mx-[2%] lg:h-[340px] lg:min-h-0 xl:h-[397px]">
      <svg class="absolute inset-0 -z-10 size-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient :id="`${uid}-g`" x1="1" y1="0" x2="0" y2="0.3">
            <stop offset="0" style="stop-color: var(--color-primary-deep)" />
            <stop offset="1" style="stop-color: var(--color-primary)" />
          </linearGradient>
        </defs>
        <path :d="path" :fill="`url(#${uid}-g)`" />
      </svg>

      <!-- vertical pager in the notch -->
      <div
        v-if="count > 1"
        class="pager absolute -top-12 z-20 flex w-[34px] flex-col items-center gap-0.5 rounded-full pt-12 pb-3 md:w-[38px] lg:-top-14 lg:pt-[58px]"
        :style="{ insetInlineStart: wide ? '53%' : '50%', transform: wide ? 'translateX(50%)' : 'translateX(50%)' }"
        role="group"
        aria-label="انتخاب اسلاید"
      >
        <button
          v-for="(_, i) in slides"
          :key="i"
          type="button"
          class="group grid w-full place-items-center py-1"
          :aria-label="`اسلاید ${toFaDigits(i + 1)}`"
          :aria-current="i === index ? 'true' : undefined"
          @click="go(i)"
        >
          <span class="block rounded-full transition-all duration-300" :class="i === index ? 'h-6 w-[5px] bg-primary-deep' : 'size-[7px] border border-ink/50 group-hover:bg-ink/30'" />
        </button>
      </div>

      <div class="grid h-full lg:grid-cols-[1.35fr_1fr]">
        <!-- text -->
        <div class="relative z-10 order-2 flex flex-col justify-center px-6 pt-2 pb-9 text-on-primary sm:px-10 lg:order-1 lg:ps-[4.5%] lg:pe-4 lg:pt-10 lg:pb-0" :style="{ '--emphasis': emphasis }" aria-live="polite">
          <Transition mode="out-in" enter-active-class="transition duration-500 ease-out" enter-from-class="opacity-0 translate-x-6" leave-active-class="transition duration-200" leave-to-class="opacity-0">
            <div :key="index">
              <RichText as="h1" :text="slide!.title" class="text-[22px] leading-[1.7] font-black md:text-[27px] xl:text-[30px]" />
              <p class="mt-3 text-[14px] leading-[2] text-on-primary/90 md:mt-5 md:text-[16px] xl:text-[17px]">{{ slide!.text }}</p>
              <SmartLink :to="slide!.cta.href" class="mt-6 inline-flex h-12 items-center gap-3 rounded-control bg-surface px-8 text-[15px] font-bold text-ink shadow-soft transition hover:-translate-y-0.5 md:mt-8 md:h-[58px] md:px-12 md:text-[16px]">
                <AppIcon name="arrow-up-left" :size="18" />
                {{ slide!.cta.label }}
              </SmartLink>
            </div>
          </Transition>
        </div>
        <!-- image -->
        <div class="relative order-1 h-[230px] sm:h-[270px] lg:order-2 lg:h-auto">
          <Transition mode="out-in" enter-active-class="transition duration-500 ease-out" enter-from-class="opacity-0 scale-95" leave-active-class="transition duration-200" leave-to-class="opacity-0">
            <img
              :key="index"
              :src="slide!.image"
              alt=""
              class="animate-float absolute inset-x-0 -top-10 mx-auto h-[112%] w-auto max-w-none object-contain drop-shadow-[0_30px_30px_rgba(60,0,10,0.35)] lg:inset-x-auto lg:-top-[13%] lg:left-[1%] lg:h-[118%] lg:max-w-[112%]"
            />
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pager {
  background: linear-gradient(to bottom, color-mix(in srgb, var(--color-ink) 7%, transparent), color-mix(in srgb, var(--color-surface) 85%, transparent));
  backdrop-filter: blur(6px);
}
</style>
