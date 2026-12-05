<script setup lang="ts">
import { SmartLink } from '@templates/core'
import AppIcon from './AppIcon.vue'

/** "مشاهده همه" with a small red square arrow. */
defineProps<{ label: string; href: string }>()
</script>

<template>
  <SmartLink :to="href" class="group inline-flex shrink-0 items-center gap-2.5 text-[13px] font-medium whitespace-nowrap text-ink hover:text-primary md:text-[15px]">
    {{ label }}
    <span class="grid size-[22px] place-items-center rounded-[7px] bg-primary text-on-primary shadow-red transition-transform duration-200 group-hover:-translate-x-1 md:size-6">
      <AppIcon name="arrow-left" :size="14" />
    </span>
  </SmartLink>
</template>
