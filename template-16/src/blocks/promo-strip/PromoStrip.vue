<script setup lang="ts">
import { RichText, SmartLink } from '@templates/core'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import PromoVine from '@/components/art/PromoVine.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { PromoStripProps } from '.'

const props = defineProps<PromoStripProps>()
const tones: Record<string, { bg: string; ink: string; mark: string; leaf: string; bloom: string; heart: string }> = {
  pomegranate: { bg: '#a3222f', ink: '#ffffff', mark: '#ffdf94', leaf: '#7fae7b', bloom: '#ffb3a7', heart: '#ffd98a' },
  green: { bg: '#1f5746', ink: '#ffffff', mark: '#ffdf94', leaf: '#7cc09c', bloom: '#f4f0df', heart: '#e2b04a' },
  cream: { bg: '#fbeccb', ink: '#4a3a1c', mark: '#a3222f', leaf: '#5c8a5b', bloom: '#d94f4f', heart: '#8c1f2c' },
  navy: { bg: '#223a5e', ink: '#ffffff', mark: '#ffdf94', leaf: '#7fa8c9', bloom: '#ffd2c4', heart: '#e2b04a' },
}
const index = ref(0)
const paused = ref(false)
const slide = computed(() => props.slides[index.value % Math.max(1, props.slides.length)])
const tone = computed(() => tones[slide.value?.tone ?? ''] ?? tones.pomegranate!)
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

let timer: ReturnType<typeof setTimeout> | undefined
function tick() {
  timer = setTimeout(() => {
    if (!paused.value && !document.hidden && props.slides.length > 1) index.value = (index.value + 1) % props.slides.length
    tick()
  }, Math.max(2, props.seconds) * 1000)
}
onMounted(() => { if (!still) tick() })
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div v-if="slide" class="t16-full relative h-12 overflow-hidden transition-colors duration-500 md:h-15" :style="{ background: tone.bg, color: tone.ink }" role="region" aria-label="پیشنهاد ویژه" @pointerenter="paused = true" @pointerleave="paused = false">
    <PromoVine v-bind="tone" class="absolute inset-y-0 start-0 h-full -scale-x-100 max-md:-start-16 max-md:opacity-80" />
    <PromoVine v-bind="tone" class="absolute inset-y-0 end-0 h-full max-md:-end-16 max-md:opacity-80" />
    <SmartLink :to="href" class="group absolute inset-0 flex items-center justify-center px-12 -outline-offset-4">
      <Transition name="promo" mode="out-in">
        <span :key="index" :style="{ color: tone.ink, '--mark': tone.mark }" class="promo-text flex items-center gap-3 text-center text-[0.8125rem] font-bold md:text-lg"><RichText :text="slide.text" /><AppIcon name="arrow-left" :size="20" class="transition-transform group-hover:-translate-x-1 max-md:hidden" /></span>
      </Transition>
    </SmartLink>
    <button v-if="slides.length > 1 && !still" type="button" class="absolute end-1.5 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full opacity-0 transition-opacity focus-visible:opacity-100" :class="paused && 'opacity-60'" :aria-label="paused ? 'پخش پیام‌ها' : 'نگه‌داشتن پیام‌ها'" @click="paused = !paused"><AppIcon :name="paused ? 'play' : 'pause'" :size="16" /></button>
  </div>
</template>

<style scoped>
.promo-text :deep(.rich-strong) { color: var(--mark); }
.promo-enter-active, .promo-leave-active { transition: opacity 0.3s, transform 0.3s; }
.promo-enter-from { opacity: 0; transform: translateY(14px); }
.promo-leave-to { opacity: 0; transform: translateY(-14px); }
</style>
