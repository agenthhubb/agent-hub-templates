<script setup lang="ts">
import { roundedPath, useCarousel, useCountdown, useElementSize, useProducts } from '@templates/core'
import { computed, ref, useId } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import CountdownBoxes from '@/components/ui/CountdownBoxes.vue'
import ProductCard from '@/components/ui/ProductCard.vue'
import type { DiscountCarouselProps } from '.'

const props = defineProps<DiscountCarouselProps>()
const products = useProducts(() => props.collection)
const { parts } = useCountdown(() => props.endsAt, { cycleHours: () => props.cycleHours })
const uid = useId()

const track = ref<HTMLElement | null>(null)
const { canPrev, canNext, prev, next } = useCarousel(track)
const box = ref<HTMLElement | null>(null)
const { width, height } = useElementSize(box)

/** navy panel that runs under the cards and ends in a slanted tail (desktop) */
const path = computed(() => {
  const W = width.value
  const H = height.value
  if (W < 1024 || !H) return ''
  return roundedPath([
    [W, 0, 48],
    [W, H, 56],
    [W * 0.35, H, 26],
    [W * 0.555, H * 0.09, 34],
    [W * 0.735, 0, 40],
  ])
})
</script>

<template>
  <section class="page-container pt-16 lg:pt-20">
    <div ref="box" class="relative isolate rounded-panel bg-accent pt-24 pb-6 lg:rounded-none lg:bg-transparent lg:pt-0 lg:pb-0">
      <svg class="absolute inset-0 -z-10 hidden size-full lg:block" aria-hidden="true"><path :d="path" fill="var(--color-accent)" /></svg>
      <span class="pointer-events-none absolute top-[40%] right-[6%] -z-10 hidden size-40 rounded-full bg-white/[0.04] lg:block" aria-hidden="true" />

      <div class="grid lg:grid-cols-[26.5%_minmax(0,1fr)] lg:items-end">
        <!-- panel -->
        <div class="relative px-5 text-white lg:self-stretch lg:px-0 lg:ps-[3.2%] lg:pt-[4.5%]">
          <img :src="image" alt="" class="pointer-events-none absolute -top-24 left-4 w-36 drop-shadow-2xl sm:left-10 lg:-top-[24%] lg:right-[10%] lg:left-auto lg:w-[52%]" />
          <div class="lg:mt-[58%]">
            <p class="text-[22px] font-black md:text-[26px] xl:text-[28px]">{{ title }}</p>
            <p class="mt-1 text-[15px] font-bold md:text-[17px]">{{ subtitle }}</p>
            <CountdownBoxes :parts="parts" tone="light" separators class="mt-5 md:mt-6" />
          </div>
        </div>

        <!-- cards -->
        <div class="mt-6 min-w-0 lg:-ms-[6%] lg:mt-0 lg:pt-[3.2%] lg:pb-[2.6%]">
          <ul :id="`${uid}-track`" ref="track" class="scrollbar-none flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pt-2 pb-2 md:gap-5 lg:gap-[2.4%] lg:px-0 lg:pe-[2%]" :aria-label="title">
            <li v-for="p in products" :key="p.id" class="w-[46%] shrink-0 snap-start sm:w-[31%] lg:w-[31.3%]">
              <ProductCard :product="p" class="!border-0 shadow-card" />
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="mt-5 flex justify-end gap-3 lg:mt-6 lg:ps-[3%]" :aria-controls="`${uid}-track`">
      <button type="button" class="grid size-11 place-items-center rounded-full bg-accent text-on-accent transition disabled:opacity-40 md:size-[52px]" :disabled="!canPrev" aria-label="قبلی" @click="prev">
        <AppIcon name="chevron-right" :size="20" />
      </button>
      <button type="button" class="grid size-11 place-items-center rounded-full bg-mist-strong text-ink transition hover:bg-accent hover:text-on-accent disabled:opacity-40 md:size-[52px]" :disabled="!canNext" aria-label="بعدی" @click="next">
        <AppIcon name="chevron-left" :size="20" />
      </button>
    </div>
  </section>
</template>
