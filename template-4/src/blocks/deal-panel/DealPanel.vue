<script setup lang="ts">
import { queryProducts, useCatalog } from '@templates/core'
import { computed } from 'vue'
import DealCard from '@/components/ui/DealCard.vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import SquiggleDecor from '@/components/ui/SquiggleDecor.vue'
import type { DealPanelProps } from '.'

const props = defineProps<DealPanelProps>()
const catalog = useCatalog()
const products = computed(() => queryProducts(catalog.value, props.collection))
</script>

<template>
  <section class="page-container">
    <div class="relative isolate px-4 pt-5 sm:px-7 md:pt-7 xl:px-[49px]">
      <!-- the orange panel stops part-way down the last row; the cards hang below it -->
      <div class="absolute inset-x-0 top-0 -z-10 overflow-hidden rounded-hero bg-accent-panel" :class="products.length > 3 ? 'bottom-[92px] md:bottom-[88px]' : 'bottom-[92px]'" aria-hidden="true">
        <SquiggleDecor class="absolute -top-6 end-[2%] w-[200px] text-white/25 md:w-[250px]" />
      </div>

      <SectionHeader :title="title" :view-more="viewMore" tone="onAccent">
        <template #start>
          <svg viewBox="0 0 84 92" class="-mt-4 -mb-2 hidden h-[72px] w-auto shrink-0 sm:block md:-mt-6 md:h-[86px]" aria-hidden="true">
            <path d="M50 4c10 4 13 14 7 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" />
            <g transform="rotate(-24 42 52)">
              <path d="M30 24.5a6 6 0 0 1 4.3-1.9h15.4a6 6 0 0 1 4.3 1.9l9.3 10a6 6 0 0 1 1.7 4.1V79a7 7 0 0 1-7 7H26a7 7 0 0 1-7-7V38.6a6 6 0 0 1 1.7-4.1Z" fill="#fff" />
              <circle cx="42" cy="34" r="4.6" class="fill-accent-panel" />
              <g class="fill-accent">
                <circle cx="34.5" cy="52" r="5" fill="none" class="stroke-accent" stroke-width="3.4" />
                <circle cx="49.5" cy="71" r="5" fill="none" class="stroke-accent" stroke-width="3.4" />
                <path d="M51.8 46.2 32.2 76.8" class="stroke-accent" stroke-width="3.6" stroke-linecap="round" />
              </g>
            </g>
            <path d="M72 22l5-5M75 31h6M8 26l-5-4" stroke="#fff" stroke-width="2.4" stroke-linecap="round" />
          </svg>
        </template>
      </SectionHeader>

      <ul
        class="scrollbar-none mt-5 grid snap-x snap-mandatory gap-4 max-md:-mx-4 max-md:auto-cols-[min(86%,360px)] max-md:grid-flow-col max-md:overflow-x-auto max-md:px-4 max-md:pb-3 md:mt-8 md:grid-cols-2 md:gap-x-6 md:gap-y-7 xl:grid-cols-3 xl:gap-x-[41px] xl:gap-y-[35px]"
      >
        <li v-for="p in products" :key="p.id" class="snap-start max-md:scroll-ms-4"><DealCard :product="p" :label="timerLabel" /></li>
      </ul>
    </div>
  </section>
</template>
