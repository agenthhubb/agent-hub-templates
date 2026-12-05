<script setup lang="ts">
import { useCarousel, useProducts } from '@templates/core'
import { computed, ref } from 'vue'
import CarouselArrows from '@/components/ui/CarouselArrows.vue'
import ProductCard from '@/components/ui/ProductCard.vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import type { ProductPanelProps } from '.'

const props = defineProps<ProductPanelProps>()
const products = useProducts(() => props.collection)
const track = ref<HTMLElement | null>(null)
const { canPrev, canNext, prev, next } = useCarousel(track)
const plainTitle = computed(() => props.title.replace(/\n/g, ' ').replace(/ـ/g, ''))
</script>

<template>
  <section v-if="products.length" class="page-container">
    <SectionHeader :title="title" :view-more="viewMore">
      <template v-if="panel === 'none'" #end>
        <CarouselArrows :can-prev="canPrev" :can-next="canNext" variant="plain" class="-my-2" @prev="prev" @next="next" />
      </template>
    </SectionHeader>

    <div class="relative isolate mt-6 md:mt-10 xl:mt-[52px]" :class="panel === 'full' && 'rounded-hero bg-primary pb-5 md:pb-8'">
      <div v-if="panel === 'top'" class="absolute inset-x-0 top-0 bottom-[36%] -z-10 rounded-hero bg-primary" aria-hidden="true" />
      <div v-if="panel !== 'none'" class="flex justify-end px-4 pt-4 md:px-[26px] md:pt-6">
        <CarouselArrows :can-prev="canPrev" :can-next="canNext" variant="outline" :label="plainTitle" @prev="prev" @next="next" />
      </div>
      <ul
        ref="track"
        class="scrollbar-none flex snap-x snap-mandatory gap-3 overflow-x-auto sm:gap-5 xl:gap-6"
        :class="panel === 'none' ? 'bleed-x py-2' : 'mt-4 scroll-px-4 px-4 pb-1 md:mt-6 md:scroll-px-[26px] md:px-[26px]'"
        :aria-label="plainTitle"
      >
        <li v-for="p in products" :key="p.id" class="w-[72%] shrink-0 snap-start min-[480px]:w-[47%] md:w-[31.5%] lg:w-[calc((100%-60px)/4)] xl:w-[calc((100%-72px)/4)]">
          <ProductCard :product="p" :elevated="panel === 'none'" />
        </li>
      </ul>
    </div>
  </section>
</template>
