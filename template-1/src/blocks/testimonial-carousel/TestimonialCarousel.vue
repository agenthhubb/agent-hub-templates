<script setup lang="ts">
import { useCarousel, useCatalog } from '@templates/core'
import { computed, ref } from 'vue'
import ReviewRow from '@/components/ui/ReviewRow.vue'
import YellowPanel from '@/components/ui/YellowPanel.vue'
import type { TestimonialCarouselProps } from '.'

const props = defineProps<TestimonialCarouselProps>()
const catalog = useCatalog()
const reviews = computed(() => catalog.value.reviews.slice(0, props.limit))
const track = ref<HTMLElement | null>(null)
const { canPrev, canNext, prev, next } = useCarousel(track)
</script>

<template>
  <section class="page-container">
    <YellowPanel :title="title" :can-prev="canPrev" :can-next="canNext" @prev="prev" @next="next">
      <ul ref="track" class="scrollbar-none mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto md:mt-9 xl:mt-[46px]">
        <li v-for="review in reviews" :key="review.id" class="w-full shrink-0 snap-start">
          <ReviewRow
            :review="review"
            class="min-h-[155px] rounded-[32px] bg-surface p-5 text-ink md:rounded-pill md:px-10 md:py-6 xl:px-[65px]"
          />
        </li>
      </ul>
    </YellowPanel>
  </section>
</template>
