<script setup lang="ts">
import CountUp from '@/components/ui/CountUp.vue'
import { vReveal } from '@/directives/reveal'
import type { StatBandProps } from '.'

defineProps<StatBandProps>()
</script>

<template>
  <section class="border-y border-line bg-band">
    <dl class="cells wrap grid grid-cols-2 lg:grid-cols-4">
      <div v-for="(s, i) in items" :key="s.label" v-reveal="i * 80" class="flex flex-col-reverse items-center px-4 py-6 text-center"><dt class="text-[0.88rem] text-ink-muted">{{ s.label }}</dt><dd class="text-[1.8rem] leading-[1.9] font-black text-accent md:text-[2.3rem]"><CountUp :value="s.value" /></dd></div>
    </dl>
  </section>
</template>

<style scoped>
.cells > :nth-child(even) { border-inline-start: 1px solid var(--t17-line); }
.cells > :nth-child(n + 3) { border-top: 1px solid var(--t17-line); }
@media (width >= 64rem) {
  .cells > * + * { border-inline-start: 1px solid var(--t17-line); }
  .cells > :nth-child(n + 3) { border-top: 0; }
}
</style>
