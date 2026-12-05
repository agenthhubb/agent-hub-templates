<script setup lang="ts">
/** soft concentric "fingerprint" rings behind panels (stroke = currentColor) */
withDefaults(defineProps<{ rings?: number }>(), { rings: 9 })
const arc = (i: number) => 2 * Math.PI * i * 31
</script>

<template>
  <svg viewBox="0 0 600 600" aria-hidden="true" class="pointer-events-none" fill="none">
    <g stroke="currentColor" stroke-linecap="round" stroke-width="15">
      <circle
        v-for="i in rings"
        :key="i"
        cx="300"
        cy="300"
        :r="i * 31"
        :stroke-dasharray="`${arc(i) * 0.8} ${arc(i)}`"
        :transform="`rotate(${i * 53} 300 300)`"
      />
    </g>
  </svg>
</template>
