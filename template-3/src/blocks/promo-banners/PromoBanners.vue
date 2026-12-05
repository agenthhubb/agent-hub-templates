<script setup lang="ts">
import { SmartLink } from '@templates/core'
import type { PromoBannersProps } from '.'

defineProps<PromoBannersProps>()

const tones = {
  smoke: 'bg-smoke text-ink',
  pale: 'bg-primary-pale text-ink',
  primary: 'bg-primary text-on-primary',
} as const
</script>

<template>
  <section v-if="items.length" class="page-container">
    <ul class="grid gap-5 md:gap-8 xl:gap-[72px]" :class="items.length > 1 && 'md:grid-cols-2'">
      <li v-for="(b, i) in items" :key="i">
        <SmartLink
          :to="b.href"
          class="group relative isolate grid h-full min-h-[150px] grid-cols-[1fr_1.05fr] items-center overflow-hidden rounded-panel sm:min-h-[200px] xl:min-h-[248px]"
          :class="[tones[b.tone] ?? tones.smoke, items.length === 1 && 'sm:grid-cols-[1.15fr_1fr] xl:min-h-[248px]']"
        >
          <!-- soft lighter lobe behind the text -->
          <svg class="absolute inset-y-0 right-0 -z-10 h-full w-[58%]" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path
              :d="i % 2 ? 'M100 100 H26 C34 96 38 84 41 70 C44 84 49 94 60 84 C74 70 88 72 100 60 Z' : 'M100 0 H8 C14 10 16 26 22 34 C30 24 36 10 40 0 Z'"
              fill="currentColor"
              class="text-white/25"
            />
          </svg>

          <div class="relative z-10 py-6 ps-6 pe-2 sm:ps-8 xl:ps-[44px]" :class="items.length === 1 && 'sm:ps-14 xl:ps-[126px]'">
            <span class="pointer-events-none absolute top-3 right-3 h-6 w-12 border-t-[1.5px] border-r-[1.5px] border-current opacity-40 sm:top-5 sm:right-5 sm:h-7 sm:w-[68px]" :class="items.length === 1 && 'sm:right-10 xl:right-[92px]'" aria-hidden="true" />
            <h3 class="text-[16px] leading-[1.6] font-black sm:text-[21px] xl:text-[26px]">{{ b.title }}</h3>
            <p class="mt-1 text-[11.5px] opacity-80 sm:mt-2 sm:text-[14px] xl:text-[16px]">{{ b.text }}</p>
            <span class="pointer-events-none absolute -bottom-0 left-0 mt-3 block h-6 w-16 border-b-[1.5px] border-l-[1.5px] border-current opacity-40 sm:w-[92px]" aria-hidden="true" />
          </div>
          <img :src="b.image" alt="" class="h-full max-h-[150px] w-full object-contain object-left transition-transform duration-500 group-hover:scale-[1.04] sm:max-h-[200px] xl:max-h-[248px]" loading="lazy" />
        </SmartLink>
      </li>
    </ul>
  </section>
</template>
