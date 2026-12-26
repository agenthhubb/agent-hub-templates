<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'

/** Dimmed layer with a focus trap. Closes on Escape and on a click outside the panel, and hands focus back. */
const props = withDefaults(defineProps<{ open: boolean; label: string; align?: 'center' | 'top' }>(), { align: 'center' })
const emit = defineEmits<{ close: [] }>()
const layer = ref<HTMLElement | null>(null)
let before: HTMLElement | null = null

function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape') return void emit('close')
  if (event.key !== 'Tab' || !layer.value) return
  const stops = [...layer.value.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, select, textarea, video')]
  const first = stops[0]
  const last = stops.at(-1)
  if (event.shiftKey ? document.activeElement === first : document.activeElement === last) {
    event.preventDefault()
    ;(event.shiftKey ? last : first)?.focus()
  }
}
function release() {
  window.removeEventListener('keydown', onKey)
  document.documentElement.style.overflow = ''
}
watch(() => props.open, async (open) => {
  if (!open) {
    release()
    before?.focus({ preventScroll: true })
    return
  }
  before = document.activeElement as HTMLElement | null
  document.documentElement.style.overflow = 'hidden'
  window.addEventListener('keydown', onKey)
  await nextTick()
  ;(layer.value?.querySelector<HTMLElement>('[data-autofocus]') ?? layer.value?.querySelector<HTMLElement>('button, a, input'))?.focus()
})
onBeforeUnmount(release)
</script>

<template>
  <Teleport to="body">
    <Transition name="layer">
      <div v-if="open" ref="layer" class="fixed inset-0 z-[90] flex justify-center overflow-y-auto bg-black/65 p-4" :class="align === 'top' ? 'items-start pt-20 md:pt-32' : 'items-center'" role="dialog" aria-modal="true" :aria-label="label" @pointerdown.self="emit('close')">
        <slot />
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.layer-enter-active, .layer-leave-active { transition: opacity 0.2s; }
.layer-leave-active { pointer-events: none; }
.layer-enter-from, .layer-leave-to { opacity: 0; }
</style>
