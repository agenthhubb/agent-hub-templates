<script setup lang="ts">
import { useDocumentTitle } from '@templates/core'
import BtnLink from '@/components/ui/BtnLink.vue'
import type { NotFoundProps } from '.'

defineProps<NotFoundProps>()
useDocumentTitle(() => 'صفحه پیدا نشد')
</script>

<template>
  <section class="wrap flex min-h-[calc(100svh-var(--header-h))] flex-col items-center justify-center py-16 text-center">
    <!-- woven cloth with one snapped thread -->
    <svg viewBox="0 0 520 220" class="w-full max-w-130" fill="none" stroke-width="3" stroke-linecap="round" aria-hidden="true">
      <g class="stroke-ink/22"><path v-for="i in 9" :key="`w${i}`" :d="`M${20 + i * 48} 14V206`" /><path v-for="i in 5" :key="`r${i}`" v-show="i !== 3" :d="`M20 ${20 + i * 30 + (i > 3 ? 10 : 0)}H500`" stroke-dasharray="38 10" :stroke-dashoffset="i % 2 ? 0 : 48" /></g>
      <path class="end-a stroke-accent" d="M20 114H176C204 114 206 86 226 92S232 132 214 134" /><path class="end-b stroke-accent" d="M500 114H352C322 114 318 142 298 136S292 98 312 94" />
    </svg>
    <h1 class="mt-6 text-[1.8rem] font-black md:text-[2.4rem]">{{ title }}</h1><p class="mt-2 max-w-115 text-ink-muted">{{ text }}</p><BtnLink :to="buttonHref" :label="buttonLabel" class="mt-7" />
  </section>
</template>

<style scoped>
.end-a, .end-b { animation: sway 3.6s ease-in-out infinite alternate; transform-origin: 176px 114px; }
.end-b { transform-origin: 352px 114px; animation-delay: -1.4s; }
@keyframes sway { from { transform: rotate(-7deg); } to { transform: rotate(8deg); } }
</style>
