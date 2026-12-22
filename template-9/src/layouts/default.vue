<script setup lang="ts">
import VBottomBar from '@/components/VBottomBar.vue'
import VCartPanel from '@/components/VCartPanel.vue'
import VCommand from '@/components/VCommand.vue'
import VFooter from '@/components/VFooter.vue'
import VHeader from '@/components/VHeader.vue'
import VToasts from '@/components/VToasts.vue'
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <VHeader />
    <main class="flex-1 pb-24 pt-6 lg:pb-0"><slot /></main>
    <VFooter />
    <VBottomBar />
    <VCartPanel />
    <VCommand />
    <VToasts />
  </div>
</template>
