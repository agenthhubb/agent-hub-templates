<script setup lang="ts">
import { SmartLink } from '@templates/core'
import AppIcon from './AppIcon.vue'

defineProps<{ label: string; href: string }>()
</script>

<template>
  <SmartLink :to="href" class="group inline-flex items-center gap-3 text-[14px] font-medium text-ink md:text-[16px]">
    {{ label }}
    <AppIcon name="arrow-left" :size="20" class="transition-transform duration-200 group-hover:-translate-x-1" />
  </SmartLink>
</template>
