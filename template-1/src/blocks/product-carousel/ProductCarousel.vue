<script setup lang="ts">
import { useCarousel, useProducts } from '@templates/core'
import { ref } from 'vue'
import CarouselNav from '@/components/ui/CarouselNav.vue'
import ProductCard from '@/components/ui/ProductCard.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import ViewAllLink from '@/components/ui/ViewAllLink.vue'
import type { ProductCarouselProps } from '.'

const props = defineProps<ProductCarouselProps>()
const products = useProducts(() => props.collection)
const track = ref<HTMLElement | null>(null)
const { canPrev, canNext, prev, next } = useCarousel(track)
</script>

<template>
  <section class="page-container">
    <div class="flex items-end justify-between gap-4 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center">
      <SectionHeading :title="title" />
      <CarouselNav class="hidden md:flex" :can-prev="canPrev" :can-next="canNext" @prev="prev" @next="next" />
      <ViewAllLink class="justify-self-end" :label="viewAll.label" :href="viewAll.href" />
    </div>

    <ul
      ref="track"
      class="carousel-track scrollbar-none bleed-x flex snap-x snap-mandatory overflow-x-auto pt-10 pb-8 md:pt-14 lg:mx-0 lg:px-0 xl:pt-[72px]"
    >
      <li v-for="product in products" :key="product.id" class="carousel-item shrink-0 snap-start">
        <ProductCard :product="product" />
      </li>
    </ul>
  </section>
</template>

<style scoped>
.carousel-track {
  --per: 1.55;
  --gap: 0.875rem;
  gap: var(--gap);
  /* swallow the padding that keeps badges and shadows from being clipped */
  margin-bottom: -2rem;
}
.carousel-item {
  width: calc((100% - (var(--per) - 1) * var(--gap)) / var(--per));
}
@media (width >= 40rem) {
  .carousel-track { --per: 2.4; }
}
@media (width >= 48rem) {
  .carousel-track { --per: 2.6; --gap: 1.5rem; }
}
@media (width >= 64rem) {
  .carousel-track { --per: 3; }
}
@media (width >= 80rem) {
  .carousel-track { --per: 4; --gap: 34px; }
}
</style>
