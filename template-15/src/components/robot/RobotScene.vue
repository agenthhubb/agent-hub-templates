<script setup lang="ts">
import { useElementSize, useSite } from '@templates/core'
import { onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { useInView } from '@/composables/useInView'
import { prefersReducedMotion } from '@/composables/useScrollFrame'
import type { Robot } from './robot'
import RobotFace from './RobotFace.vue'

const box = ref<HTMLElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
const robot = shallowRef<Robot | null>(null)
const { width, height } = useElementSize(box)
const visible = useInView(box, { threshold: 0 })
const { theme } = useSite()
let gone = false

function onPointer(event: PointerEvent) {
  const rect = box.value?.getBoundingClientRect()
  if (!rect || !robot.value || !visible.value) return
  const dx = event.clientX - (rect.left + rect.width / 2)
  const dy = event.clientY - (rect.top + rect.height * 0.4)
  const limit = (n: number) => Math.max(-1, Math.min(1, n))
  robot.value.look(limit(dx / (window.innerWidth * 0.42)), limit(dy / (window.innerHeight * 0.6)))
  if (Math.hypot(dx, dy) < 260) robot.value.attend()
}

onMounted(async () => {
  try {
    // three.js is its own chunk: the page is readable before it arrives
    const { createRobot } = await import('./robot')
    if (gone || !canvas.value) return
    robot.value = createRobot(canvas.value, { color: theme.value.colors.primary, still: prefersReducedMotion() })
    robot.value.resize(width.value, height.value)
    robot.value.setRunning(visible.value)
    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('pointerdown', onPointer, { passive: true }) // touch: it looks at each tap
  } catch (error) {
    console.info('[robot] WebGL is not available, showing the drawing instead', error)
  }
})
watch([width, height], ([w, h]) => robot.value?.resize(w, h))
watch(visible, (on) => robot.value?.setRunning(on))
watch(() => theme.value.colors.primary, (color) => robot.value?.setColor(color))
onBeforeUnmount(() => {
  gone = true
  window.removeEventListener('pointermove', onPointer)
  window.removeEventListener('pointerdown', onPointer)
  robot.value?.dispose()
})
</script>

<template>
  <div ref="box" class="relative" role="img" aria-label="ربات دستیار که به اشاره‌گر شما نگاه می‌کند">
    <canvas ref="canvas" class="absolute inset-0 size-full transition-opacity duration-500" :class="robot ? 'opacity-100' : 'opacity-0'" @click="robot?.hop()" />
    <RobotFace v-if="!robot" class="absolute inset-x-0 top-2 mx-auto h-[62%] md:top-8" />
  </div>
</template>
