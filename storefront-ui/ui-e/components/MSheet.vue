<script setup lang="ts">
const open = defineModel<boolean>({ required: true })
defineProps<{ title: string }>()
</script>

<template>
  <Teleport to="body">
    <Transition name="fade"><div v-if="open" class="fixed inset-0 z-[60] bg-fg/30" @click="open = false" /></Transition>
    <Transition name="panel-r">
      <aside v-if="open" class="fixed inset-y-0 right-0 z-[61] flex w-full max-w-md flex-col border-l border-rule bg-bg" role="dialog" :aria-label="title">
        <header class="flex h-16 items-center justify-between border-b border-rule px-6"><p class="font-black">{{ title }}</p><button class="m-link text-sm" @click="open = false">بستن</button></header>
        <div class="flex-1 overflow-y-auto px-6 py-4"><slot /></div>
        <footer v-if="$slots.footer" class="flex gap-2 border-t border-rule p-6"><slot name="footer" /></footer>
      </aside>
    </Transition>
  </Teleport>
</template>
