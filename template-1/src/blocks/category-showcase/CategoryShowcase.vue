<script setup lang="ts">
import { SmartLink, useCarousel } from '@templates/core'
import { ref } from 'vue'
import ShineMark from '@/components/decor/ShineMark.vue'
import YellowPanel from '@/components/ui/YellowPanel.vue'
import type { CategoryShowcaseProps } from '.'

defineProps<CategoryShowcaseProps>()
const track = ref<HTMLElement | null>(null)
const { canPrev, canNext, prev, next } = useCarousel(track)
</script>

<template>
  <section class="page-container">
    <YellowPanel :title="title" :can-prev="canPrev" :can-next="canNext" @prev="prev" @next="next">
      <ul ref="track" class="scrollbar-none mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto md:mt-9 md:gap-5 xl:mt-[46px] xl:gap-6">
        <li
          v-for="item in items"
          :key="item.title"
          class="shrink-0 snap-start"
          :class="item.size === 'lg' ? 'w-[88%] sm:w-[400px] xl:w-[626px]' : 'w-[72%] sm:w-[300px] xl:w-[413px]'"
        >
          <SmartLink
            :to="item.href"
            class="group flex h-[110px] items-center gap-4 overflow-hidden rounded-pill bg-surface text-ink sm:h-[130px] xl:h-[155px] xl:gap-6"
          >
            <img :src="item.image" alt="" class="h-full w-auto shrink-0 transition-transform duration-300 group-hover:scale-105" loading="lazy" />
            <span class="relative pe-8 text-[17px] font-medium sm:text-[20px] xl:text-[24px]">
              {{ item.title }}
              <ShineMark class="absolute -top-2 -end-3 text-ink" />
            </span>
          </SmartLink>
        </li>
      </ul>
    </YellowPanel>
  </section>
</template>
