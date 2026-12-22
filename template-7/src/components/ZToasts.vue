<script setup lang="ts">
import { Check, Info } from 'lucide-vue-next'
import { useToast } from '@templates/storefront'

const { toasts, dismiss } = useToast()
</script>

<template>
  <div class="pointer-events-none fixed left-4 top-24 z-[80] flex w-[min(90vw,340px)] flex-col gap-2">
    <TransitionGroup name="t">
      <button v-for="t in toasts" :key="t.id" class="pointer-events-auto flex items-center gap-3 rounded-2xl border border-line bg-card p-3 text-right text-sm font-semibold shadow-xl" role="status" @click="dismiss(t.id)">
        <span class="grid size-8 shrink-0 place-items-center rounded-full" :class="t.tone === 'success' ? 'bg-lime text-[#121212]' : t.tone === 'error' ? 'bg-red-500 text-white' : 'bg-soft'">
          <Check v-if="t.tone === 'success'" class="size-4" stroke-width="3" /><Info v-else class="size-4" />
        </span>
        {{ t.text }}
      </button>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.t-enter-active, .t-leave-active { transition: all .3s cubic-bezier(.2,.8,.2,1); }
.t-enter-from, .t-leave-to { opacity: 0; transform: translateX(-24px); }
</style>
