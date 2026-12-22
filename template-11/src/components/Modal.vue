<script setup lang="ts">
import { X } from 'lucide-vue-next'

const open = defineModel<boolean>({ required: true })
withDefaults(defineProps<{ title: string; side?: 'center' | 'right' }>(), { side: 'center' })
</script>

<template>
  <Teleport to="body">
    <Transition name="fade"><div v-if="open" class="fixed inset-0 z-[60] bg-black/40" @click="open = false" /></Transition>
    <Transition :name="side === 'right' ? 'sheet-r' : 'pop'">
      <div v-if="open" class="fixed z-[61] flex flex-col bg-surface" :class="side === 'right' ? 'inset-y-0 right-0 w-full max-w-sm' : 'inset-x-3 bottom-3 max-h-[86dvh] rounded-3xl md:inset-x-auto md:bottom-auto md:left-1/2 md:top-1/2 md:w-[520px] md:-translate-x-1/2 md:-translate-y-1/2'" role="dialog" :aria-label="title">
        <header class="flex h-16 shrink-0 items-center justify-between border-b border-line px-5"><p class="font-black">{{ title }}</p><button class="icon-btn" aria-label="بستن" @click="open = false"><X class="size-5" /></button></header>
        <div class="flex-1 overflow-y-auto p-5"><slot /></div>
        <footer v-if="$slots.footer" class="flex gap-2 border-t border-line p-4"><slot name="footer" /></footer>
      </div>
    </Transition>
  </Teleport>
</template>
