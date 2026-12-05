<script setup lang="ts">
import type { SiteFooterProps } from '.'

defineProps<SiteFooterProps>()
</script>

<template>
  <footer class="page-container border-t border-ink/10 py-8 text-center text-sm text-ink-muted">{{ copyright }}</footer>
</template>
