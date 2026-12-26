<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { SCENE_SECONDS, scenes } from '@/components/scenes'
import { minutes } from '@/components/scenes/clock'
import AppIcon from '@/components/ui/AppIcon.vue'
import { prefersStill, useInView } from '@/composables/useInView'

/** Plays an animated scene with a video player's controls. `run` changes when a visitor picks a scene, which starts it. */
const props = defineProps<{ scene: string; run: number; title: string }>()
const emit = defineEmits<{ next: [] }>()
const box = ref<HTMLElement | null>(null)
const t = ref(0)
const playing = ref(false)
const seen = useInView(box, { threshold: 0.4 })
const still = prefersStill()
const scene = computed(() => scenes[props.scene] ?? scenes.search!)
const ended = computed(() => t.value >= SCENE_SECONDS)
let frame = 0
let last = 0
let started = false

function loop(now: number) {
  t.value = Math.min(SCENE_SECONDS, t.value + (last ? Math.min(0.1, (now - last) / 1000) : 0))
  last = now
  if (ended.value) playing.value = false
  else frame = requestAnimationFrame(loop)
}
watch(playing, (on) => {
  cancelAnimationFrame(frame)
  last = 0
  if (on) frame = requestAnimationFrame(loop)
})
function toggle() {
  if (ended.value) t.value = 0
  playing.value = !playing.value
}
// starts by itself the first time it is on screen, and rests while it is off screen
let resting = false
watch(seen, (on) => {
  if (on && !started && !still) { started = true; playing.value = true }
  else if (on && resting) { resting = false; playing.value = true }
  else if (!on && playing.value) { resting = true; playing.value = false }
})
watch(() => [props.scene, props.run], () => { t.value = still ? SCENE_SECONDS * 0.7 : 0; started = true; playing.value = !still })
if (still) t.value = SCENE_SECONDS * 0.7
onBeforeUnmount(() => cancelAnimationFrame(frame))
const full = () => (document.fullscreenElement ? document.exitFullscreen() : box.value?.requestFullscreen?.())
</script>

<template>
  <div ref="box" class="group/player relative grid size-full place-items-center bg-black">
    <div class="w-full" role="img" :aria-label="`نمایش ${title}`"><component :is="scene.component" :t="t" /></div>
    <button type="button" class="absolute inset-0 grid place-items-center" tabindex="-1" aria-hidden="true" @click="toggle"><span class="grid size-17 place-items-center rounded-full bg-primary text-on-primary shadow-2xl transition duration-250" :class="playing ? 'scale-75 opacity-0' : 'opacity-100'"><AppIcon :name="ended ? 'replay' : 'play'" :size="26" :class="!ended && 'fill-current'" /></span></button>
    <div dir="ltr" class="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-linear-to-t from-black/80 to-transparent px-3 pt-10 pb-2 text-white transition-opacity duration-300" :class="playing && 'opacity-0 group-focus-within/player:opacity-100 group-hover/player:opacity-100'">
      <button type="button" class="grid size-10 place-items-center rounded-lg hover:bg-white/15" :aria-label="playing ? 'توقف' : ended ? 'پخش دوباره' : 'پخش'" @click="toggle"><AppIcon :name="playing ? 'pause' : ended ? 'replay' : 'play'" :size="19" class="fill-current" /></button>
      <span class="min-w-22 text-center text-xs tabular-nums">{{ minutes(t) }} / {{ minutes(SCENE_SECONDS) }}</span>
      <input type="range" min="0" :max="SCENE_SECONDS" step="0.05" :value="t" class="bar h-1.5 min-w-0 flex-1" :style="{ '--at': `${(t / SCENE_SECONDS) * 100}%` }" aria-label="جای پخش" :aria-valuetext="minutes(t)" @input="t = Number(($event.target as HTMLInputElement).value)" />
      <button type="button" class="grid size-10 place-items-center rounded-lg hover:bg-white/15" aria-label="ویدئوی بعدی" @click="emit('next')"><AppIcon name="next" :size="18" /></button>
      <button type="button" class="grid size-10 place-items-center rounded-lg hover:bg-white/15 max-sm:hidden" aria-label="تمام‌صفحه" @click="full"><AppIcon name="expand" :size="17" /></button>
    </div>
  </div>
</template>

<style scoped>
.bar { appearance: none; border-radius: 9px; background: linear-gradient(to right, var(--theme-primary) var(--at), rgb(255 255 255 / 0.35) var(--at)); cursor: pointer; }
.bar::-webkit-slider-thumb { appearance: none; width: 14px; height: 14px; border-radius: 50%; background: #fff; }
.bar::-moz-range-thumb { width: 14px; height: 14px; border: 0; border-radius: 50%; background: #fff; }
</style>
