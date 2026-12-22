<script setup lang="ts">
import { ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import PagerBars from '@/components/ui/PagerBars.vue'
import { usePagedCarousel } from '@/composables/usePagedCarousel'
import type { TestimonialsProps } from '.'

defineProps<TestimonialsProps>()
const track = ref<HTMLElement | null>(null)
const { pages, page, go } = usePagedCarousel(track)
</script>

<template>
  <section class="page-container">
    <h2 class="sr-only">{{ title }}</h2>
    <ul
      ref="track"
      class="scrollbar-none grid snap-x snap-mandatory auto-cols-[88%] grid-flow-col overflow-x-auto min-[480px]:auto-cols-[60%] md:auto-cols-[calc(100%/2)] lg:auto-cols-[calc(100%/3)] xl:auto-cols-[calc(100%/4)]"
    >
      <li v-for="(t, i) in items" :key="i" class="snap-start border-line px-4 py-2 md:px-6 xl:px-8" :class="i > 0 && 'border-s'">
        <figure>
          <figcaption class="flex items-center gap-3">
            <img :src="t.avatar" :alt="t.name" class="size-11 shrink-0 rounded-full border-[3px] border-mint-line object-cover md:size-[50px]" loading="lazy" />
            <span class="text-[14px] font-bold text-heading md:text-[15px]">{{ t.name }}</span>
            <AppIcon name="quote-mark" :size="34" class="ms-auto text-mint-deep" />
          </figcaption>
          <blockquote class="mt-4 text-justify text-[13px] leading-[2.15] text-ink/85 md:mt-5 md:text-[14px]">{{ t.text }}</blockquote>
        </figure>
      </li>
    </ul>
    <PagerBars class="mt-6 md:mt-9" :count="pages" :current="page" label="صفحه‌های نظرها" @go="go" />
  </section>
</template>
