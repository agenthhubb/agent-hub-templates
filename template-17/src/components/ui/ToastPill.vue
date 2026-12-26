<script setup lang="ts">
import { toast } from '@/composables/useToast'
import AppIcon from './AppIcon.vue'
</script>

<template>
  <Teleport to="body">
    <div role="status" class="pointer-events-none fixed inset-x-0 bottom-7 z-[95] flex justify-center">
      <Transition name="toast"><p v-if="toast.open" class="flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-[0.9rem] font-bold shadow-float"><AppIcon name="check" :size="18" class="text-accent" />{{ toast.text }}</p></Transition>
    </div>
  </Teleport>
</template>

<style scoped>
.toast-enter-active, .toast-leave-active { transition: transform 0.4s cubic-bezier(0.2, 0.9, 0.3, 1.2), opacity 0.3s; }
.toast-enter-from, .toast-leave-to { transform: translateY(4.5rem); opacity: 0; }
</style>
