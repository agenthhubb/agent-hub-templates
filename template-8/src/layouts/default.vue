<script setup lang="ts">
import PCart from '@/components/PCart.vue'
import PDock from '@/components/PDock.vue'
import PFooter from '@/components/PFooter.vue'
import PHeader from '@/components/PHeader.vue'
import PToasts from '@/components/PToasts.vue'
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <PHeader />
    <main class="flex-1 pb-28 pt-24 lg:pb-0 lg:pt-28"><slot /></main>
    <PFooter />
    <PDock />
    <PCart />
    <PToasts />
  </div>
</template>
