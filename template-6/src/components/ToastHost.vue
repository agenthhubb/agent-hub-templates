<script setup lang="ts">
import { CircleCheck, Info, X } from 'lucide-vue-next'
import { useToast } from '@templates/storefront'

const { toasts, dismiss } = useToast()
</script>

<template>
  <div class="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex flex-col items-center gap-2 px-4 lg:bottom-8">
    <TransitionGroup name="toast">
      <div v-for="t in toasts" :key="t.id" class="pointer-events-auto flex items-center gap-3 rounded-2xl bg-ink px-4 py-3 text-sm text-page shadow-2xl" role="status">
        <CircleCheck v-if="t.tone === 'success'" class="size-5 text-emerald-400" />
        <Info v-else class="size-5" :class="t.tone === 'error' ? 'text-brand-400' : 'opacity-70'" />
        {{ t.text }}
        <button class="opacity-60 hover:opacity-100" aria-label="بستن" @click="dismiss(t.id)"><X class="size-4" /></button>
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.toast-enter-active, .toast-leave-active { transition: all .25s; }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translateY(12px) scale(.97); }
</style>
