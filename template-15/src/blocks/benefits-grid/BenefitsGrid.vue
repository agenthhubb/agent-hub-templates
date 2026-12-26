<script setup lang="ts">
import { RichText } from '@templates/core'
import { reactive } from 'vue'
import DrawnIcon from '@/components/ui/DrawnIcon.vue'
import SectionBadge from '@/components/ui/SectionBadge.vue'
import type { BenefitsGridProps } from '.'

defineProps<BenefitsGridProps>()
const plays = reactive<Record<number, number>>({})
</script>

<template>
  <section class="border-b border-line">
    <div class="rail">
      <div class="flex flex-col items-center gap-6 border-b border-line px-4 py-10 text-center md:py-16">
        <SectionBadge :label="badge" :icon="badgeIcon" />
        <h2 class="text-balance max-w-3xl text-[1.75rem] leading-[1.45] font-extrabold md:text-[2.25rem]"><RichText :text="title" /></h2>
      </div>
      <!-- the 1px gap shows the line colour: hairlines stay right for any number of cells and columns -->
      <ul class="grid gap-px bg-line md:grid-cols-2 lg:grid-cols-3">
        <li v-for="(item, i) in items" :key="item.title" class="flex flex-col gap-4 bg-canvas p-6 transition-colors duration-300 hover:bg-mist md:p-8" @mouseenter="plays[i] = (plays[i] ?? 0) + 1">
          <DrawnIcon :name="item.icon" :play="plays[i]" class="size-16 text-primary" />
          <h3 class="text-[17px] font-extrabold">{{ item.title }}</h3>
          <p class="text-sm leading-7 text-ink-muted">{{ item.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>
