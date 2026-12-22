<script setup lang="ts">
import { X } from 'lucide-vue-next'

const open = defineModel<boolean>({ required: true })
defineProps<{ title: string }>()
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="open" class="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm" @click="open = false" />
    </Transition>
    <Transition name="sheet">
      <div v-if="open" class="fixed inset-x-0 bottom-0 z-50 flex max-h-[88dvh] flex-col rounded-t-[2rem] bg-card md:inset-x-auto md:bottom-auto md:left-1/2 md:top-1/2 md:w-[480px] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-[2rem]" role="dialog" :aria-label="title">
        <div class="mx-auto mt-3 h-1.5 w-12 rounded-full bg-line md:hidden" />
        <header class="flex items-center justify-between px-5 py-3">
          <p class="font-extrabold">{{ title }}</p>
          <button class="btn btn-ghost btn-icon" aria-label="بستن" @click="open = false"><X class="size-5" /></button>
        </header>
        <div class="flex-1 overflow-y-auto px-5 pb-5"><slot /></div>
        <footer v-if="$slots.footer" class="flex gap-2 border-t border-line p-4 pb-[max(1rem,env(safe-area-inset-bottom))]"><slot name="footer" /></footer>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.sheet-enter-active, .sheet-leave-active { transition: transform .3s cubic-bezier(.2,.8,.2,1), opacity .3s; }
.sheet-enter-from, .sheet-leave-to { transform: translateY(100%); }
@media (min-width: 768px) {
  .sheet-enter-from, .sheet-leave-to { transform: translate(-50%, -45%); opacity: 0; }
}
</style>
