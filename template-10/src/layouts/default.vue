<script setup lang="ts">
import MBag from '@/components/MBag.vue'
import MBar from '@/components/MBar.vue'
import MFind from '@/components/MFind.vue'
import MFooter from '@/components/MFooter.vue'
import MHeader from '@/components/MHeader.vue'
import MNotes from '@/components/MNotes.vue'
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <MHeader />
    <main class="flex-1 pb-16 lg:pb-0"><slot /></main>
    <MFooter />
    <MBar />
    <MBag />
    <MFind />
    <MNotes />
  </div>
</template>
