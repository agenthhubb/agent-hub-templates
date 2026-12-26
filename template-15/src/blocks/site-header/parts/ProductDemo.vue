<script setup lang="ts">
import { SmartLink } from '@templates/core'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import RobotFace from '@/components/robot/RobotFace.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import TypingDots from '@/components/ui/TypingDots.vue'
import type { ProductItem } from '..'

/** A tiny chat that plays one exchange per product; hovering a menu row jumps to its exchange. */
const props = defineProps<{ items: ProductItem[]; hovered: number | null }>()
const index = ref(0)
const answered = ref(false)
const playing = ref(true)
const item = computed(() => props.items[index.value])
let timer: ReturnType<typeof setTimeout> | undefined

function play() {
  clearTimeout(timer)
  answered.value = false
  timer = setTimeout(() => {
    answered.value = true
    timer = setTimeout(() => {
      if (!playing.value || props.hovered !== null) return
      index.value = (index.value + 1) % props.items.length
    }, 3200)
  }, 1100)
}
watch(index, play)
watch(() => props.hovered, (i) => {
  if (i !== null && i !== index.value) index.value = i
  else if (i === null && playing.value) play()
})
function toggle() {
  playing.value = !playing.value
  if (playing.value) play()
  else {
    clearTimeout(timer)
    answered.value = true
  }
}
onMounted(play)
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div v-if="item" class="demo flex h-[300px] flex-col rounded-panel p-4">
    <div class="flex items-center gap-2 text-[13px] font-bold text-primary">
      <AppIcon :name="item.icon" :size="18" :stroke="1.8" />{{ item.title }}
      <button type="button" class="ms-auto grid size-7 place-items-center rounded-btn bg-surface/70 hover:bg-surface" :aria-label="playing ? 'توقف نمایش' : 'ادامهٔ نمایش'" @click="toggle"><AppIcon :name="playing ? 'pause' : 'play'" :size="14" /></button>
    </div>
    <div :key="index" class="mt-4 flex flex-1 flex-col gap-3 text-[12.5px] leading-6" aria-live="off">
      <p class="w-fit max-w-[85%] animate-[t15-rise_.35s_both] self-end rounded-panel rounded-be-none bg-primary px-3 py-1.5 font-medium text-on-primary">{{ item.question }}</p>
      <div class="flex max-w-[92%] animate-[t15-rise_.35s_.3s_both] items-end gap-1.5">
        <RobotFace head-only class="w-7 shrink-0" />
        <p class="rounded-panel rounded-bs-none bg-surface px-3 py-1.5 text-ink shadow-sm"><TypingDots v-if="!answered" class="py-1.5 text-primary" /><span v-else class="animate-[t15-rise_.3s_both]">{{ item.answer }}</span></p>
      </div>
    </div>
    <SmartLink :to="item.href" class="flex h-9 items-center justify-center gap-2 rounded-btn bg-surface/75 text-[13px] font-bold text-primary transition hover:bg-surface">«{{ item.title }}» چطور کار می‌کند؟<AppIcon name="arrow-left" :size="15" /></SmartLink>
  </div>
</template>

<style scoped>
.demo {
  background: linear-gradient(
    145deg,
    color-mix(in srgb, var(--theme-primary) 12%, #dfe0ff),
    color-mix(in srgb, var(--theme-primary) 8%, var(--theme-canvas)) 48%,
    color-mix(in srgb, var(--theme-primary) 16%, #ffd9ea)
  );
}
:global([data-theme="night"] .demo) { background: linear-gradient(145deg, #2a2440, #1f1a26 48%, #3a2036); }
</style>
