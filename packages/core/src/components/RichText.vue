<script setup lang="ts">
import { computed } from 'vue'
import { parseEmphasis } from '../utils/format'

/** Renders `**word**` as <strong> — for titles that mix weights. */
const props = withDefaults(defineProps<{ text: string; as?: string }>(), { as: 'span' })
const segments = computed(() => parseEmphasis(props.text ?? ''))
</script>

<template>
  <component :is="as">
    <template v-for="(segment, i) in segments" :key="i">
      <strong v-if="segment.strong" class="rich-strong">{{ segment.text }}</strong>
      <template v-else>{{ segment.text }}</template>
    </template>
  </component>
</template>
