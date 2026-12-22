<script setup lang="ts">
import ToastHost from '@/components/ToastHost.vue'
</script>

<template>
  <div class="min-h-dvh">
    <slot />
    <ToastHost />
  </div>
</template>
