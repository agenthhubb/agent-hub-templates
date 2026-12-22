<script setup lang="ts">
import { useToast } from '@templates/storefront'

const { toasts, dismiss } = useToast()
</script>

<template>
  <div class="pointer-events-none fixed inset-x-0 top-16 z-[70] flex flex-col items-center">
    <TransitionGroup name="down">
      <button v-for="t in toasts" :key="t.id" class="pointer-events-auto w-full border-b border-rule py-3 text-center text-sm font-semibold" :class="t.tone === 'error' ? 'bg-accent text-white' : 'bg-fg text-bg'" role="status" @click="dismiss(t.id)">{{ t.text }} —</button>
    </TransitionGroup>
  </div>
</template>
