<script setup lang="ts">
import { toFaDigits, toLatinDigits } from '@templates/core'
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { prefersStill, useInView } from '@/composables/useInView'

/** Counts the number inside `value` up from zero once; anything around the number («+», «٪») stays put. */
const props = defineProps<{ value: string }>()
const el = ref<HTMLElement | null>(null)
const seen = useInView(el, { once: true, threshold: 0.4 })
const parts = computed(() => /^(\D*)([\d,]+)(.*)$/s.exec(toLatinDigits(props.value)))
const at = ref(prefersStill() ? 1 : 0)
let frame = 0
watch(seen, (on) => {
  if (!on || at.value === 1) return
  const start = performance.now()
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / 1300)
    at.value = 1 - (1 - t) ** 3
    if (t < 1) frame = requestAnimationFrame(step)
  }
  frame = requestAnimationFrame(step)
})
onBeforeUnmount(() => cancelAnimationFrame(frame))
const shown = computed(() => {
  if (!parts.value) return props.value
  const total = Number(parts.value[2]!.replaceAll(',', ''))
  return toFaDigits(`${parts.value[1]}${Math.round(total * at.value).toLocaleString('en-US')}${parts.value[3]}`)
})
</script>

<template><span ref="el"><span aria-hidden="true">{{ shown }}</span><span class="sr-only">{{ value }}</span></span></template>
