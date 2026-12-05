<script setup lang="ts">
import { SmartLink, useCarousel, useProducts } from '@templates/core'
import { ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import PeakDecor from '@/components/ui/PeakDecor.vue'
import ProductCard from '@/components/ui/ProductCard.vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import type { BestsellerShowcaseProps } from '.'

const props = defineProps<BestsellerShowcaseProps>()
const products = useProducts(() => props.collection)
const track = ref<HTMLElement | null>(null)
const { canPrev, canNext, prev, next } = useCarousel(track)
</script>

<template>
  <section v-if="products.length" class="page-container">
    <SectionHeader :title="title" :view-more="viewMore" />
    <div class="mt-6 grid gap-5 md:mt-10 lg:grid-cols-[minmax(0,281px)_minmax(0,1fr)] lg:gap-0 xl:mt-[52px]">
      <SmartLink :to="promo.href" class="group relative isolate grid h-44 place-items-center overflow-hidden rounded-panel bg-primary sm:h-56 lg:h-auto lg:min-h-[438px]" :aria-label="promo.alt">
        <img :src="promo.image" :alt="promo.alt" class="h-full w-auto object-contain transition-transform duration-500 group-hover:scale-105 lg:h-auto lg:w-[92%]" />
        <PeakDecor class="absolute bottom-0 left-1/2 -z-10 h-[15%] w-[57%] -translate-x-1/2" />
      </SmartLink>

      <div class="flex min-w-0 items-center gap-1 lg:ps-2 xl:gap-2">
        <button type="button" class="hidden size-10 shrink-0 place-items-center rounded-full text-ink transition hover:bg-mist disabled:opacity-30 lg:grid" :disabled="!canPrev" aria-label="قبلی" @click="prev">
          <AppIcon name="chevron-right" :size="26" />
        </button>
        <ul ref="track" class="scrollbar-none -my-4 flex min-w-0 flex-1 snap-x snap-mandatory gap-3 overflow-x-auto px-1 py-4 sm:gap-5 xl:gap-6" aria-label="محصولات پرفروش">
          <li v-for="p in products" :key="p.id" class="w-[72%] shrink-0 snap-start min-[480px]:w-[47%] md:w-[31.5%] lg:w-[calc((100%-20px)/2)] xl:w-[calc((100%-48px)/3)]">
            <ProductCard :product="p" elevated />
          </li>
        </ul>
        <button type="button" class="hidden size-10 shrink-0 place-items-center rounded-full text-ink transition hover:bg-mist disabled:opacity-30 lg:grid" :disabled="!canNext" aria-label="بعدی" @click="next">
          <AppIcon name="chevron-left" :size="26" />
        </button>
      </div>
    </div>
  </section>
</template>
