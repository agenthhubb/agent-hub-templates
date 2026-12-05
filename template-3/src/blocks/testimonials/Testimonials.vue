<script setup lang="ts">
import { toFaDigits, useCarousel, useCatalog } from '@templates/core'
import { computed, ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import MixedText from '@/components/ui/MixedText.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import type { TestimonialsProps } from '.'

const props = defineProps<TestimonialsProps>()
const catalog = useCatalog()

const items = computed(() =>
  [...catalog.value.reviews]
    .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
    .slice(0, props.limit)
    .map((r) => ({ review: r, product: catalog.value.products.find((p) => p.id === r.productId) })),
)
const track = ref<HTMLElement | null>(null)
const { canPrev, canNext, prev, next } = useCarousel(track)
const score = (n: number) => toFaDigits(String(Math.round(n * 10) / 10))
</script>

<template>
  <section v-if="items.length" class="page-container">
    <SectionTitle :title="title" />
    <div class="relative isolate mt-6 md:mt-10 xl:mt-[66px]">
      <div class="absolute inset-x-0 top-0 -z-10 h-[150px] rounded-hero bg-primary md:h-[180px]" aria-hidden="true" />
      <button type="button" class="absolute top-[86px] right-2 z-10 hidden size-11 place-items-center rounded-full text-on-primary transition hover:bg-on-primary/15 disabled:opacity-40 md:top-[108px] md:grid xl:right-[46px]" :disabled="!canPrev" aria-label="نظر قبلی" @click="prev">
        <AppIcon name="chevron-right" :size="28" />
      </button>
      <button type="button" class="absolute top-[86px] left-2 z-10 hidden size-11 place-items-center rounded-full text-on-primary transition hover:bg-on-primary/15 disabled:opacity-40 md:top-[108px] md:grid xl:left-[46px]" :disabled="!canNext" aria-label="نظر بعدی" @click="next">
        <AppIcon name="chevron-left" :size="28" />
      </button>
      <div class="px-4 md:px-16 xl:px-[112px]">
      <ul ref="track" class="scrollbar-none -mx-2 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-2 px-2 pt-4 pb-4 md:gap-6 md:pt-[18px] xl:gap-12" aria-label="نظرات خریداران">
        <li v-for="{ review, product } in items" :key="review.id" class="w-[88%] shrink-0 snap-start md:w-[calc((100%-24px)/2)] xl:w-[calc((100%-48px)/2)]">
          <figure class="flex h-full flex-col rounded-card bg-surface p-5 shadow-soft ring-1 ring-line/60 md:p-8">
            <RouterLink v-if="product" :to="`/product/${product.slug}`" class="flex items-center gap-4 hover:text-primary">
              <img :src="product.images[0]" alt="" class="size-14 shrink-0 object-contain md:size-[72px]" loading="lazy" />
              <span class="line-clamp-2 text-[14px] leading-[1.7] md:text-[17px]"><MixedText :text="product.title" /></span>
            </RouterLink>
            <figcaption class="mt-4 flex items-center gap-4 text-[13px] md:mt-6 md:text-[15px]">
              <span class="font-medium">{{ review.author }}</span>
              <span class="flex items-center gap-1 text-[13px] md:text-[14px]" :aria-label="`امتیاز ${review.rating} از ۵`">
                {{ score(review.rating) }} <AppIcon name="star" :size="18" class="text-rating" />
              </span>
            </figcaption>
            <blockquote class="mt-3 text-[13px] leading-[2.1] text-ink/70 md:text-[15px]">{{ review.text }}</blockquote>
          </figure>
        </li>
      </ul>
      </div>
    </div>
  </section>
</template>
