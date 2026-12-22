<script setup lang="ts">
import AnnounceBar from '@/components/AnnounceBar.vue'
import SearchPalette from '@/components/SearchPalette.vue'
import ZFooter from '@/components/ZFooter.vue'
import ZHeader from '@/components/ZHeader.vue'
import ZTabBar from '@/components/ZTabBar.vue'
import ZToasts from '@/components/ZToasts.vue'
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <AnnounceBar />
    <ZHeader />
    <main class="flex-1 pb-20 lg:pb-0"><slot /></main>
    <ZFooter />
    <ZTabBar />
    <SearchPalette />
    <ZToasts />
  </div>
</template>
