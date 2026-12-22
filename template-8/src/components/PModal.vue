<script setup lang="ts">
import { X } from 'lucide-vue-next'

const open = defineModel<boolean>({ required: true })
defineProps<{ title: string }>()
</script>

<template>
  <Teleport to="body">
    <Transition name="fade"><div v-if="open" class="fixed inset-0 z-[60] bg-ink/30 backdrop-blur-md" @click="open = false" /></Transition>
    <Transition name="zoom">
      <div v-if="open" class="glass fixed inset-x-3 bottom-3 z-[61] flex max-h-[86dvh] flex-col rounded-[2rem] shadow-2xl md:inset-x-auto md:bottom-auto md:left-1/2 md:top-1/2 md:w-[500px] md:-translate-x-1/2 md:-translate-y-1/2" role="dialog" :aria-label="title">
        <header class="flex items-center justify-between px-6 pb-2 pt-5"><p class="text-lg font-black">{{ title }}</p><button class="p-round" aria-label="بستن" @click="open = false"><X class="size-5" /></button></header>
        <div class="flex-1 overflow-y-auto px-6 pb-6"><slot /></div>
        <footer v-if="$slots.footer" class="flex gap-2 px-6 pb-6"><slot name="footer" /></footer>
      </div>
    </Transition>
  </Teleport>
</template>
