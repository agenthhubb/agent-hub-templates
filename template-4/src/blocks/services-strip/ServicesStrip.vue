<script setup lang="ts">
import AppIcon from '@/components/ui/AppIcon.vue'
import type { ServicesStripProps } from '.'

defineProps<ServicesStripProps>()
</script>

<template>
  <section v-if="items.length" class="page-container">
    <ul class="grid grid-cols-2 gap-x-3 gap-y-7 rounded-hero bg-mist px-5 py-7 md:flex md:items-center md:justify-around md:gap-0 md:px-6 md:py-0 lg:h-[112px] lg:justify-between lg:px-[6%]">
      <template v-for="(s, i) in items" :key="s.title + s.text">
        <li v-if="i > 0" class="hidden h-9 w-px shrink-0 bg-ink/20 md:block" aria-hidden="true" />
        <li class="flex items-center justify-center gap-3 md:h-[100px] md:gap-3.5">
          <span class="relative isolate grid size-[50px] shrink-0 place-items-center text-ink md:size-[58px]" aria-hidden="true">
            <span class="absolute start-[-16%] end-[22%] top-[24%] bottom-[-16%] -z-10 rounded-[14px] bg-peach" />
            <AppIcon :name="s.icon" :size="44" class="md:size-[50px]" />
          </span>
          <span class="leading-[1.5]">
            <span class="block text-[13px] font-medium text-ink md:text-[15px]">{{ s.title }}</span>
            <span class="block text-[12px] text-ink/70 md:text-[14px]">{{ s.text }}</span>
          </span>
        </li>
      </template>
    </ul>
  </section>
</template>
