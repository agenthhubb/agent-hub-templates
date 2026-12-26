<script setup lang="ts">
import { RichText } from '@templates/core'
import WaveField from '@/components/art/WaveField.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import BtnLink from '@/components/ui/BtnLink.vue'
import { vReveal } from '@/directives/reveal'
import type { HeroWavesProps } from '.'

defineProps<HeroWavesProps>()
</script>

<template>
  <section class="t17-hero relative isolate flex min-h-[calc(100svh-var(--header-h))] items-center justify-center py-14">
    <div v-if="waves" class="absolute inset-0 -z-1"><WaveField /></div>
    <div v-reveal class="wrap flex max-w-200 flex-col items-center text-center">
      <p v-if="badge" class="flex items-center gap-2 rounded-full border border-line bg-canvas/55 px-3.5 py-1 text-[0.85rem] text-ink-muted"><AppIcon :name="badgeIcon" :size="14" class="fill-accent text-accent" />{{ badge }}</p>
      <h1 class="mt-5 text-[2.1rem] leading-[1.5] font-black text-balance md:text-[3.6rem]"><RichText :text="title" /></h1>
      <p v-if="text" class="veil mt-4 max-w-145 text-[1.05rem] text-ink-muted">{{ text }}</p>
      <div class="mt-6 flex flex-wrap justify-center gap-2"><BtnLink v-if="ctaLabel" :to="ctaHref" :label="ctaLabel" size="lg" /><BtnLink v-if="secondLabel" :to="secondHref" :label="secondLabel" size="lg" tone="ghost" icon="arrow-down" /></div>
      <ul v-if="points.length" class="veil mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[0.85rem] text-ink-muted"><li v-for="p in points" :key="p.label" class="flex items-center gap-1.5"><span class="grid size-3.5 place-items-center rounded-full bg-primary text-on-primary"><AppIcon name="check" :size="9" :stroke="4" /></span>{{ p.label }}</li></ul>
    </div>
  </section>
</template>

<style scoped>
/* a little of the page colour behind the small text, so a lit thread never runs through the letters at full strength */
.veil { text-shadow: 0 0 4px var(--theme-canvas), 0 0 4px var(--theme-canvas), 0 0 10px var(--theme-canvas), 0 0 14px var(--theme-canvas); }
</style>
