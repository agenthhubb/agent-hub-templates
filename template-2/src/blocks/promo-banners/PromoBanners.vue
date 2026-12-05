<script setup lang="ts">
import { RichText, SmartLink } from '@templates/core'
import type { PromoBannersProps } from '.'

defineProps<PromoBannersProps>()
</script>

<template>
  <section class="page-container">
    <ul class="scrollbar-none bleed-x flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 xl:gap-6">
      <li v-for="(item, i) in items" :key="i" class="w-[84%] shrink-0 snap-center sm:w-[60%] md:w-auto">
        <SmartLink
          :to="item.cta.href"
          class="topo-lines group relative isolate flex h-[180px] items-center gap-3 overflow-hidden rounded-panel px-5 text-white md:h-[190px] md:px-4 xl:h-[224px] xl:gap-5 xl:px-7"
          :style="{ backgroundColor: item.background || 'var(--color-primary)', '--emphasis': item.emphasis, backgroundPosition: i % 2 ? 'left -60px top -30px' : 'right -80px bottom -60px' }"
        >
          <img :src="item.image" alt="" loading="lazy" class="h-[86%] w-[40%] shrink-0 object-contain drop-shadow-[0_18px_22px_rgba(0,0,0,0.3)] transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3" />
          <span class="flex min-w-0 flex-1 flex-col items-start">
            <RichText as="span" :text="item.title" class="text-[15px] leading-[2] font-black whitespace-pre-line md:text-[14px] xl:text-[18px]" />
            <span class="mt-3 inline-flex h-10 items-center rounded-control bg-white/20 px-6 text-[13px] font-bold backdrop-blur-sm transition group-hover:bg-white/30 xl:mt-4 xl:h-11 xl:px-8 xl:text-[14px]">{{ item.cta.label }}</span>
          </span>
        </SmartLink>
      </li>
    </ul>
  </section>
</template>
