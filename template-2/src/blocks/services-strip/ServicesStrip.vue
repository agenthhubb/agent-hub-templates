<script setup lang="ts">
import AppIcon from '@/components/ui/AppIcon.vue'
import type { ServicesStripProps } from '.'

defineProps<ServicesStripProps>()
</script>

<template>
  <section class="page-container">
    <ul class="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4 xl:gap-8">
      <li v-for="item in items" :key="item.title" class="flex flex-col gap-3 rounded-card bg-surface p-4 shadow-soft ring-1 ring-line/50 sm:flex-row sm:items-center md:gap-4 md:p-5 xl:p-6">
        <span class="grid size-12 shrink-0 place-items-center rounded-[14px] bg-mist md:size-[60px] md:rounded-[16px]">
          <AppIcon :name="item.icon" :size="28" />
        </span>
        <span class="min-w-0">
          <span class="block text-[14px] font-black md:text-[16px] xl:text-[17px]">{{ item.title }}</span>
          <span class="mt-1 block text-[11px] leading-[1.8] text-ink/80 md:text-[12px]">{{ item.text }}</span>
        </span>
      </li>
    </ul>
  </section>
</template>
