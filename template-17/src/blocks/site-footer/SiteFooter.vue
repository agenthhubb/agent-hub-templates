<script setup lang="ts">
import { SmartLink } from '@templates/core'
import type { SiteFooterProps } from '.'
defineProps<SiteFooterProps>()
</script>

<template>
  <footer class="t17-footer border-t border-line"><div class="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-7 text-[0.88rem] text-ink-muted"><p>{{ copyright }}</p><nav class="flex flex-wrap gap-x-6 gap-y-2" aria-label="پیوندهای پابرگ"><SmartLink v-for="l in links" :key="l.label" :to="l.href" class="transition-colors hover:text-accent">{{ l.label }}</SmartLink></nav></div></footer>
</template>
