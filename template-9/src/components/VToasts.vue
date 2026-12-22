<script setup lang="ts">
import { useToast } from '@templates/storefront'

const { toasts, dismiss } = useToast()
</script>

<template>
  <div class="pointer-events-none fixed bottom-20 left-4 z-[70] flex flex-col gap-2 lg:bottom-6">
    <TransitionGroup name="drop">
      <button v-for="t in toasts" :key="t.id" class="panel pointer-events-auto flex items-center gap-3 py-3 pl-4 pr-3 text-sm font-semibold shadow-2xl" role="status" @click="dismiss(t.id)">
        <span class="h-8 w-1 rounded-full" :class="t.tone === 'error' ? 'bg-hot' : t.tone === 'success' ? 'bg-ok' : 'bg-volt'" />
        <span class="mono text-[10px] text-dim">{{ t.tone === 'error' ? 'ERR' : 'OK' }}</span>{{ t.text }}
      </button>
    </TransitionGroup>
  </div>
</template>
