<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'

const props = defineProps<{ value: string; label: string }>()
const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

async function copy() {
  try {
    await navigator.clipboard.writeText(props.value)
  } catch {
    // no clipboard permission: the value stays selectable next to the button
    return
  }
  copied.value = true
  clearTimeout(timer)
  timer = setTimeout(() => (copied.value = false), 1800)
}
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <button type="button" class="grid size-10 shrink-0 place-items-center rounded-btn border border-line transition-colors hover:border-primary hover:text-primary" :class="copied && 'border-success! text-success!'" :aria-label="copied ? 'کپی شد' : `کپی ${label}`" @click="copy">
    <AppIcon :key="String(copied)" :name="copied ? 'check' : 'copy'" :size="17" class="animate-[t15-rise_.2s_both]" /><span class="sr-only" aria-live="polite">{{ copied ? 'کپی شد' : '' }}</span>
  </button>
</template>
