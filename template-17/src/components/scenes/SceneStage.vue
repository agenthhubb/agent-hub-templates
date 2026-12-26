<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import { along } from './clock'

/** A shop window drawn at 960×540 and scaled to its box, with an optional pointer: `[second, x, y]` stops and the moments it clicks. */
const props = withDefaults(defineProps<{ t: number; path?: Array<[number, number, number]>; clicks?: number[] }>(), { path: () => [], clicks: () => [] })
const box = ref<HTMLElement | null>(null)
const scale = ref(0.7)
const spot = computed(() => (props.path.length ? along(props.t, props.path) : null))
const press = computed(() => props.clicks.map((at) => props.t - at).find((d) => d >= 0 && d < 0.5))
let sizes: ResizeObserver | undefined
onMounted(() => {
  sizes = new ResizeObserver(() => { scale.value = (box.value?.clientWidth ?? 672) / 960 })
  sizes.observe(box.value!)
})
onBeforeUnmount(() => sizes?.disconnect())
</script>

<template>
  <div ref="box" class="relative aspect-video w-full overflow-hidden bg-[#e4e6da]">
    <div class="absolute end-auto top-0 left-0 h-135 w-240 origin-top-left text-[#1d2210]" :style="{ transform: `scale(${scale})` }">
      <div class="absolute inset-x-8 top-7 bottom-0 overflow-hidden rounded-t-2xl bg-white shadow-[0_20px_60px_-20px_rgb(0_0_0/.35)]">
        <div class="flex h-16 items-center gap-8 border-b border-black/8 px-7"><b class="text-xl font-black">کاشانه</b><span class="flex gap-6 text-[0.95rem] text-black/55"><span>خانه</span><span>محصولات</span><span>مجله</span></span><span class="ms-auto flex gap-3 text-black/60"><AppIcon name="search" /><AppIcon name="account" /><AppIcon name="cart" /></span></div>
        <div class="relative h-[calc(100%-4rem)]"><slot /></div>
      </div>
      <template v-if="spot">
        <i v-if="press !== undefined" class="absolute size-12 rounded-full border-3 border-[#b87700]" :style="{ left: `${spot.x - 24}px`, top: `${spot.y - 24}px`, opacity: 1 - press * 2, transform: `scale(${0.4 + press * 1.6})` }" />
        <svg class="absolute size-8 drop-shadow-md" viewBox="0 0 24 24" :style="{ left: `${spot.x - 5}px`, top: `${spot.y - 3}px` }"><path d="M4 2v17l4.600-4.300 3 6.800 3-1.300-3-6.700H18Z" fill="#12140c" stroke="#fff" stroke-width="1.500" /></svg>
      </template>
    </div>
  </div>
</template>
