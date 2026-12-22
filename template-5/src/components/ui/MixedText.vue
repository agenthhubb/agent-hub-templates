<script setup lang="ts">
import { computed } from 'vue'

/**
 * Persian text with Latin model names ("ساعت هوشمند مدل mbn112"). The theme font
 * draws every digit in Persian; Latin runs keep Latin digits and their own
 * direction, as in the design.
 */
const props = defineProps<{ text: string }>()
const RUN = /([A-Za-z0-9][A-Za-z0-9 .\-+/"']*[A-Za-z0-9"]|[A-Za-z])/g
const parts = computed(() => {
  const out: Array<{ t: string; latin: boolean }> = []
  let last = 0
  for (const m of props.text.matchAll(RUN)) {
    if (!/[A-Za-z]/.test(m[0])) continue
    if (m.index! > last) out.push({ t: props.text.slice(last, m.index), latin: false })
    out.push({ t: m[0], latin: true })
    last = m.index! + m[0].length
  }
  if (last < props.text.length) out.push({ t: props.text.slice(last), latin: false })
  return out
})
</script>

<template>
  <template v-for="(p, i) in parts" :key="i"><bdi v-if="p.latin" dir="ltr" class="latin-digits">{{ p.t }}</bdi><template v-else>{{ p.t }}</template></template>
</template>
