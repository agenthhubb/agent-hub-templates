<script setup lang="ts">
import { SmartLink } from '@templates/core'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import DemoSite from '@/components/demo/DemoSite.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import { prefersStill, useInView } from '@/composables/useInView'
import { findDemo } from '@/content/demos'
import type { DemoItem } from '.'

const props = defineProps<{ item: DemoItem; number: string }>()
const SITE = 1200
const card = ref<HTMLElement | null>(null)
const page = ref<HTMLElement | null>(null)
const site = ref<HTMLElement | null>(null)
const near = useInView(card, { once: true, margin: '500px' })
const spec = computed(() => findDemo(props.item.design))
const width = ref(283)
const travel = ref(0)
const over = ref(false)
const still = prefersStill()

let sizes: ResizeObserver | undefined
onMounted(() => {
  sizes = new ResizeObserver(() => { width.value = card.value?.clientWidth ?? 283 })
  sizes.observe(card.value!)
})
onBeforeUnmount(() => sizes?.disconnect())
/** Measured on hover, when the photos have given the page its real height. */
function start() {
  if (still) return
  const height = (site.value ?? page.value)?.getBoundingClientRect().height ?? 0
  if (card.value) travel.value = Math.max(0, height - card.value.clientHeight)
  over.value = true
}
// touch screens have no hover: the card in the middle of the screen plays instead
const touch = window.matchMedia('(hover: none)').matches
const middle = useInView(card, { margin: '-38% 0px -38% 0px' })
watch(middle, (on) => { if (touch) on ? start() : (over.value = false) })
</script>

<template>
  <div ref="card" class="card group relative aspect-square overflow-hidden rounded-card border border-line bg-band transition-[transform,border-color,box-shadow] duration-250 hover:-translate-y-1 hover:border-accent hover:shadow-float">
    <SmartLink :to="item.href || `/demos/${item.design}`" class="absolute inset-0 z-2 rounded-card -outline-offset-2" @pointerenter="!touch && start()" @pointerleave="!touch && (over = false)" @focus="start" @blur="over = false"><span class="sr-only">پیش‌نمایش {{ item.title }}</span></SmartLink>
    <div ref="page" class="page" :style="{ transform: `translateY(${over ? -travel : 0}px)`, transitionDuration: `${over ? Math.max(1.2, travel / 230) : 0.9}s` }" aria-hidden="true">
      <img v-if="item.image" :src="item.image" alt="" class="w-full" loading="lazy" />
      <div v-else-if="near && spec" ref="site" inert class="absolute start-0 top-0 origin-top-right" :style="{ width: `${SITE}px`, transform: `scale(${width / SITE})` }"><DemoSite :spec="spec" /></div>
    </div>
    <span class="absolute start-2.5 top-2.5 z-1 rounded-full border border-white/20 bg-[#12140c]/75 px-3 text-[0.78rem] leading-6 font-black text-white backdrop-blur-sm">{{ number }}</span>
    <span class="absolute end-2.5 top-2.5 z-1 grid size-9 scale-50 place-items-center rounded-full bg-primary text-on-primary opacity-0 transition duration-250 group-focus-within:scale-100 group-focus-within:opacity-100 group-hover:scale-100 group-hover:opacity-100"><AppIcon name="arrow-corner" :size="18" /></span>
    <span class="absolute inset-x-0 bottom-0 z-1 bg-linear-to-t from-black/85 to-transparent px-3 pt-12 pb-3 text-white" aria-hidden="true"><b class="block text-[0.95rem] leading-7 md:text-base">{{ item.title }}</b></span>
  </div>
</template>

<style scoped>
.page { transition-property: transform; transition-timing-function: linear; will-change: transform; }
</style>
