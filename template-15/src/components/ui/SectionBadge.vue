<script setup lang="ts">
import AppIcon from './AppIcon.vue'
defineProps<{ label: string; icon?: string; solid?: boolean }>()
</script>

<template>
  <span
    v-if="label"
    class="inline-flex w-fit items-center justify-center gap-1.5 border px-6 py-1.5 text-xs leading-4 font-medium whitespace-nowrap"
    :class="solid ? 'border-primary bg-primary text-on-primary' : 'border-line-strong text-primary'"
  >
    <AppIcon v-if="icon" :name="icon" :size="14" />{{ label }}
  </span>
</template>
