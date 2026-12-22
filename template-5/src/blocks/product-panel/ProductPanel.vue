<script setup lang="ts">
import { useProducts } from '@templates/core'
import { ref, useId } from 'vue'
import ProductCard from '@/components/ui/ProductCard.vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import { usePagedCarousel } from '@/composables/usePagedCarousel'
import type { ProductPanelProps } from '.'

const props = defineProps<ProductPanelProps>()
const uid = useId()
const products = useProducts(() => props.collection)
const track = ref<HTMLElement | null>(null)
const { pages, page, go, canPrev, canNext } = usePagedCarousel(track)
</script>

<template>
  <section class="page-container">
    <div class="rounded-panel" :class="tone === 'panel' ? 'bg-mist px-4 pt-6 pb-5 sm:px-6 md:px-8 md:pt-9 md:pb-8 xl:px-11 xl:pt-[46px] xl:pb-[50px]' : ''">
      <SectionHeader :title="title" :view-more="viewMore" :arrows="pages > 1" :can-prev="canPrev" :can-next="canNext" @prev="go(page - 1)" @next="go(page + 1)" />
      <ul
        :id="`${uid}-list`"
        ref="track"
        class="scrollbar-none -mx-2 mt-5 grid snap-x snap-mandatory auto-cols-[calc((100%-0.75rem)/1.55)] grid-flow-col gap-3 scroll-px-2 overflow-x-auto px-2 py-2 min-[480px]:auto-cols-[calc((100%-1rem)/2)] min-[480px]:gap-4 md:mt-8 md:auto-cols-[calc((100%-2.5rem)/3)] md:gap-5 lg:auto-cols-[calc((100%-4.5rem)/4)] lg:gap-6 xl:mt-10"
        :aria-label="title.replace(/\*/g, '')"
      >
        <li v-for="p in products" :key="p.id" class="snap-start"><ProductCard :product="p" :badge="badge === 'brand' ? 'brand' : 'discount'" :elevated="tone === 'none'" /></li>
      </ul>
    </div>
  </section>
</template>
