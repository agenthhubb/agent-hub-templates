<script setup lang="ts">
import { SmartLink } from '@templates/core'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { FeatureStripProps } from '.'

defineProps<FeatureStripProps>()
</script>

<template>
  <section class="page-container">
    <ul class="grid grid-cols-2 gap-y-6 lg:grid-cols-4">
      <li v-for="(item, i) in items" :key="item.title" class="flex" :class="[i % 2 === 1 && 'max-lg:border-s max-lg:border-line', i > 0 && 'lg:border-s lg:border-line']">
        <component
          :is="item.href ? SmartLink : 'div'"
          :to="item.href || undefined"
          class="group flex flex-1 flex-col items-center gap-2.5 px-2 text-center sm:flex-row sm:items-center sm:gap-4 sm:px-4 sm:text-start lg:justify-center xl:gap-5"
        >
          <AppIcon :name="item.icon" :size="52" class="size-11 text-heading transition-transform duration-300 group-hover:-translate-y-0.5 sm:size-[52px]" />
          <span class="min-w-0">
            <span class="block text-[13.5px] font-black text-heading sm:text-[15px] xl:text-[16.5px]">{{ item.title }}</span>
            <span class="mt-1 block text-[11.5px] leading-[1.8] text-ink/70 sm:text-[12px] xl:text-[12.5px]">{{ item.text }}</span>
          </span>
        </component>
      </li>
    </ul>
  </section>
</template>
