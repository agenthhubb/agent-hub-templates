<script setup lang="ts">
import { SmartLink } from '@templates/core'
import AppIcon from '@/components/ui/AppIcon.vue'
defineProps<{ icon: string; title: string; text?: string; href: string }>()
</script>

<template>
  <SmartLink :to="href" class="group/row flex items-center gap-3 rounded-btn p-2 transition-colors hover:bg-mist">
    <span class="grid size-9 shrink-0 place-items-center rounded-btn bg-primary text-on-primary transition-transform duration-200 group-hover/row:scale-105"><AppIcon :name="icon" :size="18" :stroke="1.8" /></span>
    <span class="min-w-0">
      <b class="block text-[14px] leading-6 font-bold">{{ title }}</b>
      <span v-if="text" class="block text-xs leading-5 text-ink-muted">{{ text }}</span>
    </span>
  </SmartLink>
</template>
