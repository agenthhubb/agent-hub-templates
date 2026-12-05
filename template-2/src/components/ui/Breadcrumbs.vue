<script setup lang="ts">
import { SmartLink } from '@templates/core'
import AppIcon from './AppIcon.vue'

defineProps<{ items: Array<{ label: string; href?: string }> }>()
</script>

<template>
  <nav class="text-[12px] text-ink-muted md:text-[13px]" aria-label="مسیر">
    <ol class="flex flex-wrap items-center gap-1.5">
      <li><SmartLink to="/" class="hover:text-ink">خانه</SmartLink></li>
      <template v-for="(item, i) in items" :key="i">
        <li aria-hidden="true"><AppIcon name="chevron-left" :size="12" /></li>
        <li v-if="item.href && i < items.length - 1"><SmartLink :to="item.href" class="hover:text-ink">{{ item.label }}</SmartLink></li>
        <li v-else class="line-clamp-1 text-ink/75" aria-current="page">{{ item.label }}</li>
      </template>
    </ol>
  </nav>
</template>
