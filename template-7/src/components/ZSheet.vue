<script setup lang="ts">
import { X } from 'lucide-vue-next'

const open = defineModel<boolean>({ required: true })
withDefaults(defineProps<{ title: string; side?: 'left' | 'right' }>(), { side: 'left' })
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="open" class="fixed inset-0 z-[65] bg-black/40 backdrop-blur-sm" @click="open = false" />
    </Transition>
    <Transition :name="side === 'left' ? 'sl' : 'sr'">
      <aside v-if="open" class="fixed inset-y-2 z-[66] flex w-[min(94vw,440px)] flex-col rounded-[1.5rem] bg-card shadow-2xl" :class="side === 'left' ? 'left-2' : 'right-2'" role="dialog" :aria-label="title">
        <header class="flex items-center justify-between border-b border-line px-6 py-4">
          <p class="text-lg font-black">{{ title }}</p>
          <button class="z-icon" aria-label="بستن" @click="open = false"><X class="size-5" /></button>
        </header>
        <div class="flex-1 overflow-y-auto px-6 py-4"><slot /></div>
        <footer v-if="$slots.footer" class="flex gap-2 border-t border-line p-4"><slot name="footer" /></footer>
      </aside>
    </Transition>
  </Teleport>
</template>

<style scoped>
.sl-enter-active, .sl-leave-active, .sr-enter-active, .sr-leave-active { transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.sl-enter-from, .sl-leave-to { transform: translateX(calc(-100% - 1rem)); }
.sr-enter-from, .sr-leave-to { transform: translateX(calc(100% + 1rem)); }
</style>
