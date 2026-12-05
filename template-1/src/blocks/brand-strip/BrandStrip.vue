<script setup lang="ts">
import { useCarousel, useCatalog } from '@templates/core'
import { ref } from 'vue'
import CarouselNav from '@/components/ui/CarouselNav.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import ViewAllLink from '@/components/ui/ViewAllLink.vue'
import type { BrandStripProps } from '.'

defineProps<BrandStripProps>()
const catalog = useCatalog()
const track = ref<HTMLElement | null>(null)
const { canPrev, canNext, prev, next } = useCarousel(track)

/** wordmark styles for brands without a logo file */
const styles = [
  'font-serif italic text-[30px] tracking-wide',
  'font-serif uppercase text-[22px] tracking-[0.32em]',
  'font-sans font-black italic text-[28px] -tracking-[0.02em]',
  'font-serif text-[32px]',
  'font-mono uppercase text-[20px] tracking-[0.25em]',
  'font-sans font-light uppercase text-[24px] tracking-[0.4em]',
]
</script>

<template>
  <section class="page-container">
    <div class="flex items-end justify-between gap-4 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center">
      <SectionHeading :title="title" />
      <CarouselNav class="hidden md:flex" :can-prev="canPrev" :can-next="canNext" @prev="prev" @next="next" />
      <ViewAllLink class="justify-self-end" :label="viewAll.label" :href="viewAll.href" />
    </div>
    <ul ref="track" class="scrollbar-none mt-6 flex snap-x snap-mandatory overflow-x-auto md:mt-10" dir="ltr">
      <li
        v-for="(brand, i) in catalog.brands"
        :key="brand.id"
        class="grid h-24 w-1/3 shrink-0 snap-start place-items-center md:h-28 md:w-1/4 lg:w-1/6"
      >
        <img v-if="brand.logo" :src="brand.logo" :alt="brand.name" class="max-h-12 opacity-40 grayscale transition hover:opacity-80" />
        <span
          v-else
          class="text-ink/25 transition-colors duration-200 select-none hover:text-ink/60"
          :class="styles[i % styles.length]"
        >
          {{ brand.name }}
        </span>
      </li>
    </ul>
  </section>
</template>
