<script setup lang="ts">
import { parseEmphasis } from '@templates/core'
import { computed, ref } from 'vue'
import BrandMark from '@/components/ui/BrandMark.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import { useInView } from '@/composables/useInView'
import type { InstallmentPanelProps } from '.'

const props = defineProps<InstallmentPanelProps>()
const parts = computed(() => parseEmphasis(props.title))
const panel = ref<HTMLElement | null>(null)
const seen = useInView(panel, { once: true, threshold: 0.4 })
</script>

<template>
  <section class="inner">
    <div ref="panel" class="relative overflow-hidden rounded-panel bg-accent px-5 py-10 text-center text-on-accent md:px-12">
      <BrandMark class="absolute -bottom-20 -start-10 h-72 opacity-[0.06]" />
      <h2 class="relative text-balance text-2xl leading-[1.6] font-extrabold md:text-[2rem]"><template v-for="(p, i) in parts" :key="i"><span v-if="p.strong" class="relative inline-block text-primary">{{ p.text }}<svg viewBox="0 0 200 14" preserveAspectRatio="none" class="absolute inset-x-0 -bottom-2 h-2.5 w-full" fill="none" aria-hidden="true"><path class="stroke" :class="seen && 'is-drawn'" pathLength="1" d="M196 5C140 1 60 3 4 9c50-3 110-3 150 1" stroke="currentColor" stroke-width="3" stroke-linecap="round" vector-effect="non-scaling-stroke" /></svg></span><template v-else>{{ p.text }}</template></template></h2>
      <p class="relative mx-auto mt-5 max-w-2xl text-sm leading-8 text-on-accent/80 md:text-base">{{ text }}</p>
      <ul class="relative mt-8 flex justify-center"><li v-for="p in perks" :key="p.label" class="flex flex-1 flex-col items-center gap-2 px-2 text-sm font-medium not-first:border-s not-first:border-white/25 md:max-w-60 md:text-base"><AppIcon :name="p.icon" :size="27" class="text-primary" />{{ p.label }}</li></ul>
    </div>
  </section>
</template>

<style scoped>
.stroke { stroke-dasharray: 1; stroke-dashoffset: 1; }
.stroke.is-drawn { animation: t16-draw 0.9s ease-out 0.2s forwards; }
</style>
