<script setup lang="ts">
import { CheckCircle2, Info } from 'lucide-vue-next'
import { useToast } from '@templates/storefront'

const { toasts, dismiss } = useToast()
</script>

<template>
  <div class="pointer-events-none fixed inset-x-0 top-20 z-[70] flex flex-col items-center gap-2 px-4">
    <TransitionGroup name="drop">
      <button v-for="t in toasts" :key="t.id" class="card pointer-events-auto flex items-center gap-2 px-4 py-3 text-sm font-semibold shadow-xl" role="status" @click="dismiss(t.id)">
        <CheckCircle2 v-if="t.tone === 'success'" class="size-5 text-primary" /><Info v-else class="size-5" :class="t.tone === 'error' ? 'text-hot' : 'text-muted'" />{{ t.text }}
      </button>
    </TransitionGroup>
  </div>
</template>
