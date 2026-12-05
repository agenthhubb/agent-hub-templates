<script setup lang="ts">
import type { DividerProps } from '.'

defineProps<DividerProps>()
</script>

<template>
  <div class="page-container">
    <hr class="mx-auto border-0 border-t border-ink/10" :class="width === 'narrow' ? 'max-w-xl' : ''" />
  </div>
</template>
