<script setup lang="ts">
import { SmartLink } from '@templates/core'
import AppIcon from './AppIcon.vue'
defineProps<{ items: Array<{ label: string; href?: string }> }>()
</script>

<template>
  <nav aria-label="مسیر صفحه"><ol class="flex flex-wrap items-center gap-1.5 text-sm text-ink-muted"><li v-for="(i, n) in items" :key="i.label" class="flex items-center gap-1.5"><AppIcon v-if="n" name="chevron-left" :size="14" /><SmartLink v-if="i.href" :to="i.href" class="py-1.5 hover:text-gold-ink">{{ i.label }}</SmartLink><span v-else class="py-1.5 font-bold text-ink" aria-current="page">{{ i.label }}</span></li></ol></nav>
</template>
