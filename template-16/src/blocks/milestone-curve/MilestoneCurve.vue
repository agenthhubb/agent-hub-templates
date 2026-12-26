<script setup lang="ts">
import { ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import { useInView } from '@/composables/useInView'
import type { MilestoneCurveProps } from '.'

defineProps<MilestoneCurveProps>()
const root = ref<HTMLElement | null>(null)
const seen = useInView(root, { once: true, threshold: 0.35 })
</script>

<template>
  <section class="inner">
    <SectionTitle v-if="title" :title="title" />
    <div ref="root" class="relative mt-10">
      <!-- the stations sit on the crests and troughs: 1/8, 3/8, 5/8 and 7/8 of the width -->
      <svg viewBox="0 0 1000 120" preserveAspectRatio="none" class="absolute inset-x-0 top-0 h-30 w-full text-primary max-md:hidden" fill="none" aria-hidden="true"><path class="curve" :class="seen && 'is-drawn'" pathLength="1" d="M1000 60C950 60 925 28 875 28S700 92 625 92 450 28 375 28 200 92 125 92 40 60 0 60" stroke="currentColor" stroke-width="3" vector-effect="non-scaling-stroke" /></svg>
      <ol class="relative grid gap-8 md:grid-cols-4 md:gap-4">
        <li v-for="(m, i) in items" :key="m.title" class="station flex gap-4 md:flex-col md:items-center md:text-center" :class="[seen && 'is-in', i < items.length - 1 && 'max-md:before:absolute max-md:before:start-[1.6875rem] max-md:before:top-14 max-md:before:-bottom-8 max-md:before:border-s-2 max-md:before:border-gold-line']" :style="{ '--i': i }">
          <span class="grid size-14 shrink-0 place-items-center rounded-full border-3 border-primary bg-surface text-gold-ink" :class="i % 2 ? 'md:mt-16' : 'md:mt-0'"><AppIcon :name="m.icon" :size="24" /></span>
          <div :class="i % 2 ? '' : 'md:mt-16'"><p class="text-sm font-bold text-gold-ink">{{ m.year }}</p><h3 class="mt-0.5 text-lg font-extrabold">{{ m.title }}</h3><p class="mt-1 text-sm leading-7 text-ink-muted">{{ m.text }}</p></div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.curve { stroke-dasharray: 1; stroke-dashoffset: 1; }
.curve.is-drawn { animation: t16-draw 1.6s ease-in-out forwards; }
.station { position: relative; opacity: 0; transform: translateY(10px); transition: opacity 0.4s, transform 0.4s; transition-delay: calc(var(--i) * 0.32s + 0.1s); }
.station.is-in { opacity: 1; transform: none; }
</style>
