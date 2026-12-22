<script setup lang="ts">
import { useProducts } from '@templates/core'
import { ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import ProductCard from '@/components/ui/ProductCard.vue'
import TailButton from '@/components/ui/TailButton.vue'
import { usePagedCarousel } from '@/composables/usePagedCarousel'
import type { OfferCarouselProps } from '.'

const props = defineProps<OfferCarouselProps>()
const products = useProducts(() => props.collection)
const track = ref<HTMLElement | null>(null)
const { pages, page, go, canPrev, canNext } = usePagedCarousel(track)
</script>

<template>
  <section class="page-container">
    <div class="flex flex-col gap-5 rounded-panel bg-mist px-4 py-6 sm:px-6 md:p-8 lg:flex-row lg:items-stretch lg:gap-4 lg:py-[22px] lg:ps-9 lg:pe-[22px] xl:gap-6">
      <!-- intro -->
      <div class="flex shrink-0 items-center gap-4 lg:w-[150px] lg:flex-col lg:items-stretch lg:gap-0 lg:pt-6 xl:w-[158px]">
        <div class="min-w-0 flex-1 lg:flex-none">
          <h2 class="leading-[1.35]">
            <span class="block text-[24px] font-black text-heading md:text-[28px] xl:text-[31px]">{{ title }}</span>
            <span class="block text-[17px] font-normal text-heading/85 md:text-[19px] xl:text-[21px]">{{ subtitle }}</span>
          </h2>
          <span class="mt-3 block h-px bg-line-strong lg:mt-4" aria-hidden="true" />
          <p class="mt-2.5 text-[13px] text-ink-muted lg:mt-3.5 xl:text-[14.5px]">{{ caption }}</p>
          <TailButton v-if="viewMore?.label" :label="viewMore.label" :href="viewMore.href" size="sm" class="mt-4 lg:mt-5" />
        </div>
        <img v-if="image" :src="image" alt="" class="w-[96px] shrink-0 object-contain sm:w-[120px] lg:mx-auto lg:mt-auto lg:w-[122px]" loading="lazy" />
      </div>

      <!-- products, with an arrow on each side -->
      <div class="relative flex min-w-0 flex-1 items-center gap-1 lg:gap-2">
        <button type="button" class="hidden size-8 shrink-0 place-items-center text-ink transition hover:text-primary disabled:text-smoke sm:grid" :disabled="!canPrev" aria-label="قبلی" @click="go(page - 1)">
          <AppIcon name="chevron-right" :size="17" />
        </button>
        <ul
          ref="track"
          class="scrollbar-none -my-2 grid min-w-0 flex-1 snap-x snap-mandatory auto-cols-[calc((100%-0.75rem)/1.55)] grid-flow-col gap-3 overflow-x-auto py-2 min-[480px]:auto-cols-[calc((100%-1rem)/2)] min-[480px]:gap-4 md:auto-cols-[calc((100%-2rem)/3)] xl:auto-cols-[calc((100%-3rem)/4)]"
          aria-label="محصولات تخفیف‌دار"
        >
          <li v-for="p in products" :key="p.id" class="snap-start"><ProductCard :product="p" badge="discount" /></li>
        </ul>
        <button type="button" class="hidden size-8 shrink-0 place-items-center text-ink transition hover:text-primary disabled:text-smoke sm:grid" :disabled="!canNext" aria-label="بعدی" @click="go(page + 1)">
          <AppIcon name="chevron-left" :size="17" />
        </button>
        <span class="sr-only" aria-live="polite">{{ pages > 1 ? `صفحهٔ ${page + 1} از ${pages}` : '' }}</span>
      </div>
    </div>
  </section>
</template>
