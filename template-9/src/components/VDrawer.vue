<script setup lang="ts">
import { X } from 'lucide-vue-next'

const open = defineModel<boolean>({ required: true })
defineProps<{ title: string }>()
</script>

<template>
  <Teleport to="body">
    <Transition name="fade"><div v-if="open" class="fixed inset-0 z-[60] bg-black/60" @click="open = false" /></Transition>
    <Transition name="slide-r">
      <aside v-if="open" class="fixed inset-y-0 right-0 z-[61] flex w-full max-w-sm flex-col border-l border-edge bg-panel" role="dialog" :aria-label="title">
        <header class="flex h-16 items-center justify-between border-b border-edge px-5"><p class="font-black">{{ title }}</p><button class="v-ico" aria-label="بستن" @click="open = false"><X class="size-5" /></button></header>
        <div class="flex-1 overflow-y-auto p-5"><slot /></div>
        <footer v-if="$slots.footer" class="flex gap-2 border-t border-edge p-4"><slot name="footer" /></footer>
      </aside>
    </Transition>
  </Teleport>
</template>
