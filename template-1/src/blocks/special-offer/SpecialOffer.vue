<script setup lang="ts">
import { toFaDigits, useCarousel, useProducts } from '@templates/core'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import SparkleStar from '@/components/decor/SparkleStar.vue'
import SwirlRings from '@/components/decor/SwirlRings.vue'
import CarouselNav from '@/components/ui/CarouselNav.vue'
import ProductCard from '@/components/ui/ProductCard.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import ViewAllLink from '@/components/ui/ViewAllLink.vue'
import type { SpecialOfferProps } from '.'

const props = defineProps<SpecialOfferProps>()
const products = useProducts(() => props.collection)
const track = ref<HTMLElement | null>(null)
const { canPrev, canNext, prev, next } = useCarousel(track)

const now = ref(Date.now())
let timer = 0
onMounted(() => {
  timer = window.setInterval(() => (now.value = Date.now()), 1000)
})
onBeforeUnmount(() => clearInterval(timer))

const end = computed(() => {
  const parsed = props.endsAt ? Date.parse(props.endsAt) : NaN
  if (!Number.isNaN(parsed)) return parsed
  const midnight = new Date()
  midnight.setHours(24, 0, 0, 0)
  return midnight.getTime()
})
const parts = computed(() => {
  const left = Math.max(0, Math.floor((end.value - now.value) / 1000))
  const pad = (n: number) => toFaDigits(String(n).padStart(2, '0'))
  return [
    { value: pad(Math.floor(left / 3600)), label: 'ساعت' },
    { value: pad(Math.floor((left % 3600) / 60)), label: 'دقیقه' },
    { value: pad(left % 60), label: 'ثانیه' },
  ]
})
</script>

<template>
  <section class="page-container">
    <div class="relative isolate overflow-hidden rounded-panel bg-primary px-4 pt-8 pb-4 text-on-primary sm:px-8 md:px-10 md:py-10 xl:px-[64px] xl:py-[56px]">
      <SwirlRings class="absolute -top-56 -right-56 -z-10 w-[760px] text-white/[0.09]" />
      <SparkleStar :size="20" twinkle class="absolute top-8 left-[46%] text-white" />
      <div class="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:items-center lg:gap-10 xl:grid-cols-[290px_minmax(0,1fr)]">
        <div>
          <SectionHeading :title="title" tone="light" />
          <p class="mt-4 text-[14px] leading-[2] opacity-80">{{ text }}</p>
          <div class="mt-6 flex gap-2.5" dir="ltr" role="timer" aria-label="زمان باقی‌مانده">
            <template v-for="(part, i) in parts" :key="part.label">
              <span v-if="i > 0" class="self-center pb-5 text-[22px] font-black" aria-hidden="true">:</span>
              <div class="grid w-[68px] place-items-center rounded-chip bg-surface py-2.5 text-ink">
                <span class="text-[24px] leading-tight font-black tabular-nums">{{ part.value }}</span>
                <span class="text-[11px] text-ink-muted">{{ part.label }}</span>
              </div>
            </template>
          </div>
          <div class="mt-7 hidden items-center justify-between gap-4 lg:flex">
            <CarouselNav variant="ink" :can-prev="canPrev" :can-next="canNext" @prev="prev" @next="next" />
            <ViewAllLink :label="viewAll.label" :href="viewAll.href" class="!text-on-primary" />
          </div>
        </div>
        <ul ref="track" class="offer-track scrollbar-none flex snap-x snap-mandatory overflow-x-auto pt-9 pb-6 text-ink">
          <li v-for="product in products" :key="product.id" class="offer-item shrink-0 snap-start">
            <ProductCard :product="product" />
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.offer-track {
  --per: 1.45;
  --gap: 0.875rem;
  gap: var(--gap);
  margin-bottom: -1rem;
}
.offer-item {
  width: calc((100% - (var(--per) - 1) * var(--gap)) / var(--per));
}
@media (width >= 40rem) {
  .offer-track { --per: 2.3; }
}
@media (width >= 64rem) {
  .offer-track { --per: 2.4; --gap: 1.5rem; }
}
@media (width >= 80rem) {
  .offer-track { --per: 3; --gap: 28px; }
}
</style>
