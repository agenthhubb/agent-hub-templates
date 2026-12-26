<script setup lang="ts">
import { ProseText, RichText, toFaDigits } from '@templates/core'
import { ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import BreadCrumb from '@/components/ui/BreadCrumb.vue'
import PhotoBox from '@/components/ui/PhotoBox.vue'
import type { AboutStoryProps } from '.'

const props = defineProps<AboutStoryProps>()
const index = ref(0)
const move = (step: number) => (index.value = (index.value + step + props.slides.length) % props.slides.length)
let from = 0
const start = (e: PointerEvent) => (from = e.clientX)
function end(e: PointerEvent) {
  const by = e.clientX - from
  if (Math.abs(by) > 45) move(by > 0 ? 1 : -1)
}
</script>

<template>
  <section class="inner">
    <BreadCrumb v-if="crumb" :items="[{ label: 'خانه', href: '/' }, { label: crumb }]" />
    <div v-if="slides.length" class="relative mt-3 h-64 touch-pan-y overflow-hidden rounded-panel select-none sm:h-80 md:h-[27rem]" role="group" aria-roledescription="اسلایدر" aria-label="عکس دفترها" @pointerdown="start" @pointerup="end">
      <Transition name="slide"><PhotoBox :key="index" :src="slides[index]!.image" :alt="slides[index]!.caption" eager class="absolute inset-0" /></Transition>
      <div class="absolute start-0 bottom-0 flex items-center gap-3 rounded-se-panel bg-surface py-3 ps-3 pe-6" aria-live="polite"><AppIcon name="pin" class="text-gold-ink" /><b>{{ slides[index]!.caption }}</b><span class="text-sm text-ink-muted">{{ toFaDigits(index + 1) }}/{{ toFaDigits(slides.length) }}</span></div>
      <div v-if="slides.length > 1" class="absolute end-4 bottom-4 flex gap-2"><button v-for="d in [-1, 1]" :key="d" type="button" class="grid size-12 place-items-center rounded-btn bg-surface hover:text-gold-ink" :aria-label="d < 0 ? 'عکس قبلی' : 'عکس بعدی'" @click="move(d)"><AppIcon :name="d < 0 ? 'chevron-right' : 'chevron-left'" /></button></div>
    </div>
    <div class="mt-12 grid items-center gap-x-14 gap-y-8 lg:grid-cols-[1fr_30rem]"><div><h1 class="text-[1.65rem] leading-[1.6] font-black md:text-[2.1rem]"><RichText :text="title" /></h1><ProseText :text="text" class="prose-fa mt-4 text-ink-muted" /></div><div class="grid grid-cols-2 gap-3"><PhotoBox v-for="(m, i) in images" :key="i" :src="m.image" class="h-32 rounded-box sm:h-44" :class="i % 2 ? 'translate-y-4' : '-translate-y-1'" /></div></div>
  </section>
</template>

<style scoped>
.slide-enter-active, .slide-leave-active { transition: opacity 0.5s; }
.slide-enter-from, .slide-leave-to { opacity: 0; }
</style>
