<script setup lang="ts">
import { SmartLink } from '@templates/core'
import AppIcon from './AppIcon.vue'

defineProps<{ items: Array<{ label: string; href?: string }> }>()
</script>

<template>
  <nav class="text-[12px] text-ink/70 md:text-[13px]" aria-label="مسیر">
    <ol class="flex flex-wrap items-center gap-2">
      <li><SmartLink to="/" class="hover:text-primary">صفحه اصلی</SmartLink></li>
      <template v-for="(item, i) in items" :key="i">
        <li class="text-primary" aria-hidden="true"><AppIcon name="chevron-left" :size="13" /></li>
        <li v-if="item.href && i < items.length - 1"><SmartLink :to="item.href" class="hover:text-primary">{{ item.label }}</SmartLink></li>
        <li v-else class="line-clamp-1 text-ink/60" aria-current="page">{{ item.label }}</li>
      </template>
    </ol>
  </nav>
</template>
