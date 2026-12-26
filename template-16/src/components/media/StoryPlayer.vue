<script setup lang="ts">
import { toFaDigits } from '@templates/core'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import PhotoBox from '@/components/ui/PhotoBox.vue'

export interface Scene { image: string; title: string; text: string }

/** Plays `video` when there is one; otherwise a captioned photo story that moves on by itself. */
const props = defineProps<{ video: string; poster: string; scenes: Scene[]; label: string }>()
const emit = defineEmits<{ close: [] }>()
const SECONDS = 5
const index = ref(0)
const at = ref(0)
const playing = ref(true)
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const scene = computed(() => props.scenes[index.value])

let frame = 0
let last = 0
function loop(now: number) {
  if (playing.value && last) {
    at.value += (now - last) / 1000 / SECONDS
    if (at.value >= 1) {
      if (index.value < props.scenes.length - 1) go(index.value + 1)
      else { at.value = 1; playing.value = false }
    }
  }
  last = now
  frame = requestAnimationFrame(loop)
}
function go(i: number) {
  index.value = Math.max(0, Math.min(props.scenes.length - 1, i))
  at.value = 0
}
function toggle() {
  if (!playing.value && at.value >= 1) go(0)
  playing.value = !playing.value
}
onMounted(() => {
  if (props.video) return
  if (still) playing.value = false
  frame = requestAnimationFrame(loop)
})
onBeforeUnmount(() => cancelAnimationFrame(frame))
</script>

<template>
  <div class="on-dark relative aspect-video max-h-[80dvh] w-full max-w-4xl overflow-hidden rounded-card bg-black text-white max-md:aspect-[4/5]" @keydown.left="go(index + 1)" @keydown.right="go(index - 1)">
    <video v-if="video" :src="video" :poster="poster" class="size-full object-contain" controls autoplay playsinline />
    <template v-else-if="scene">
      <Transition name="scene"><div :key="index" class="absolute inset-0"><PhotoBox :src="scene.image" eager class="scene-photo size-full" :class="{ 'is-still': still }" :style="{ animationPlayState: playing ? 'running' : 'paused' }" /></div></Transition>
      <div class="absolute inset-0 bg-[linear-gradient(transparent_15%,rgb(0_0_0/.5)_60%,rgb(0_0_0/.88))]" />
      <div class="absolute inset-x-0 bottom-0 p-5 md:p-8">
        <div class="flex items-end gap-4">
          <div class="min-w-0 flex-1" aria-live="polite"><p class="text-sm font-medium text-primary">{{ toFaDigits(index + 1) }} از {{ toFaDigits(scenes.length) }}</p><p class="mt-1 text-xl font-extrabold md:text-3xl">{{ scene.title }}</p><p class="mt-2 max-w-xl text-sm leading-7 text-white/85 md:text-base">{{ scene.text }}</p></div>
          <button data-autofocus type="button" class="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-on-primary" :aria-label="playing ? 'توقف' : 'پخش'" @click="toggle"><AppIcon :name="playing ? 'pause' : 'play'" /></button>
        </div>
        <div class="mt-5 flex gap-1.5"><button v-for="(s, i) in scenes" :key="s.title" type="button" class="h-6 flex-1 py-2.5" :aria-label="`بخش ${toFaDigits(i + 1)}: ${s.title}`" :aria-current="i === index" @click="go(i)"><span class="block h-1 overflow-hidden rounded-full bg-white/30"><i class="block h-full bg-primary" :style="{ width: `${(i < index ? 1 : i === index ? at : 0) * 100}%` }" /></span></button></div>
      </div>
    </template>
    <button type="button" class="absolute end-3 top-3 grid size-11 place-items-center rounded-full bg-black/55 hover:bg-black/75" :aria-label="`بستن ${label}`" @click="emit('close')"><AppIcon name="close" /></button>
  </div>
</template>

<style scoped>
.scene-enter-active, .scene-leave-active { transition: opacity 0.6s; }
.scene-enter-from, .scene-leave-to { opacity: 0; }
.scene-photo:not(.is-still) { animation: push 6s linear both; }
@keyframes push { from { transform: scale(1.01); } to { transform: scale(1.09); } }
</style>
