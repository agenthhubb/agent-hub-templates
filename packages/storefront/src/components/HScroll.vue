<script setup lang="ts">
import { ref } from 'vue'

// Horizontal scroller with prev/next controls exposed through a slot.
const el = ref<HTMLElement | null>(null)
function scroll(dir: 1 | -1) {
  if (!el.value) return
  // RTL: "next" moves visually left, which is a negative scrollLeft.
  el.value.scrollBy({ left: -dir * el.value.clientWidth * 0.8, behavior: 'smooth' })
}
defineExpose({ scroll })
</script>

<template>
  <div class="relative">
    <slot name="controls" :next="() => scroll(1)" :prev="() => scroll(-1)" />
    <div ref="el" class="hscroll flex snap-x snap-mandatory overflow-x-auto scroll-smooth">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.hscroll { scrollbar-width: none; }
.hscroll::-webkit-scrollbar { display: none; }
</style>
