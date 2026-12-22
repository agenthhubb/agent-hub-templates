<script setup lang="ts">
import { Sparkles, Info } from 'lucide-vue-next'
import { useToast } from '@templates/storefront'

const { toasts, dismiss } = useToast()
</script>

<template>
  <div class="pointer-events-none fixed inset-x-0 top-24 z-[70] flex flex-col items-center gap-2 px-4">
    <TransitionGroup name="zoom">
      <button v-for="t in toasts" :key="t.id" class="glass pointer-events-auto flex items-center gap-2 rounded-full py-2.5 pl-5 pr-3 text-sm font-semibold shadow-xl" role="status" @click="dismiss(t.id)">
        <span class="grid size-7 place-items-center rounded-full" :class="t.tone === 'error' ? 'bg-rose-500 text-white' : 'bg-gradient-to-br from-primary to-primary-2 text-white'">
          <Sparkles v-if="t.tone === 'success'" class="size-3.5" /><Info v-else class="size-3.5" />
        </span>{{ t.text }}
      </button>
    </TransitionGroup>
  </div>
</template>
