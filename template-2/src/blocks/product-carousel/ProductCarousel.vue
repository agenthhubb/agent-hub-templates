<script setup lang="ts">
import { useCarousel, useProducts } from '@templates/core'
import { ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import ProductCard from '@/components/ui/ProductCard.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import ViewMoreLink from '@/components/ui/ViewMoreLink.vue'
import type { ProductCarouselProps } from '.'

const props = defineProps<ProductCarouselProps>()
const products = useProducts(() => props.collection)
const track = ref<HTMLElement | null>(null)
const { canPrev, canNext, prev, next } = useCarousel(track)
</script>

<template>
  <section v-if="products.length" class="page-container">
    <div class="flex items-center justify-between gap-4">
      <SectionTitle :title="title" />
      <div class="flex items-center gap-3 md:gap-6">
        <div v-if="viewMore.label" class="hidden sm:block"><ViewMoreLink :label="viewMore.label" :href="viewMore.href" /></div>
        <div class="flex gap-2">
          <button type="button" class="grid size-10 place-items-center rounded-full bg-accent text-on-accent transition disabled:opacity-35 md:size-11" :disabled="!canPrev" aria-label="قبلی" @click="prev"><AppIcon name="chevron-right" :size="18" /></button>
          <button type="button" class="grid size-10 place-items-center rounded-full bg-mist-strong transition hover:bg-accent hover:text-on-accent disabled:opacity-35 md:size-11" :disabled="!canNext" aria-label="بعدی" @click="next"><AppIcon name="chevron-left" :size="18" /></button>
        </div>
      </div>
    </div>
    <ul ref="track" class="scrollbar-none bleed-x mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto pt-1 pb-3 sm:gap-5 md:mt-8 xl:gap-[30px]" :aria-label="title.replace(/\n/g, ' ')">
      <li v-for="p in products" :key="p.id" class="w-[46%] shrink-0 snap-start sm:w-[31%] lg:w-[calc((100%-90px)/4)]">
        <ProductCard :product="p" />
      </li>
    </ul>
  </section>
</template>
