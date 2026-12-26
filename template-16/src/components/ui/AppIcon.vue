<script setup lang="ts">
import { computed } from 'vue'
import { icons } from './icons'

const props = withDefaults(defineProps<{ name: string; size?: number | string; stroke?: number }>(), { size: 20, stroke: 2 })
const icon = computed(() => icons[props.name] ?? icons.circle)
</script>

<template>
  <component :is="icon" :size="size" :stroke-width="stroke" class="shrink-0" aria-hidden="true" />
</template>
