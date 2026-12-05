<script setup lang="ts">
import { SmartLink, toFaDigits } from '@templates/core'
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { StoryStripProps } from '.'

const props = defineProps<StoryStripProps>()

const seen = ref<Set<number>>(new Set())
const openIndex = ref<number | null>(null)
const slide = ref(0)
const progress = ref(0)
const paused = ref(false)
const dialog = ref<HTMLElement | null>(null)
let opener: HTMLElement | null = null
let frame = 0
let last = 0

const story = computed(() => (openIndex.value === null ? null : props.items[openIndex.value]))
const slides = computed(() => story.value?.slides ?? [])
const current = computed(() => slides.value[slide.value])
const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function tick(now: number) {
  if (!paused.value) progress.value += (now - last) / (Math.max(3, props.duration) * 1000)
  last = now
  if (progress.value >= 1) next()
  frame = requestAnimationFrame(tick)
}

async function open(i: number, event: Event) {
  opener = event.currentTarget as HTMLElement
  openIndex.value = i
  slide.value = 0
  progress.value = 0
  seen.value.add(i)
  document.documentElement.style.overflow = 'hidden'
  last = performance.now()
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(tick)
  await nextTick()
  dialog.value?.focus()
}

function close() {
  cancelAnimationFrame(frame)
  openIndex.value = null
  document.documentElement.style.overflow = ''
  opener?.focus()
}

function next() {
  progress.value = 0
  if (slide.value < slides.value.length - 1) return slide.value++
  const n = (openIndex.value ?? 0) + 1
  if (n >= props.items.length) return close()
  openIndex.value = n
  seen.value.add(n)
  slide.value = 0
}

function prev() {
  progress.value = 0
  if (slide.value > 0) return slide.value--
  const p = (openIndex.value ?? 0) - 1
  if (p < 0) return
  openIndex.value = p
  slide.value = Math.max(0, (props.items[p]?.slides.length ?? 1) - 1)
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') close()
  else if (e.key === 'ArrowLeft') next()
  else if (e.key === 'ArrowRight') prev()
  else if (e.key === ' ') {
    e.preventDefault()
    paused.value = !paused.value
  }
}

watch(openIndex, (v) => {
  if (v === null) paused.value = false
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  if (openIndex.value !== null) document.documentElement.style.overflow = ''
})
</script>

<template>
  <section class="page-container">
    <ul class="scrollbar-none bleed-x flex snap-x gap-5 overflow-x-auto pb-2 md:gap-8 lg:mx-0 lg:justify-between lg:overflow-visible lg:px-[3%]">
      <li v-for="(item, i) in items" :key="item.title" class="shrink-0 snap-start">
        <button type="button" class="group flex flex-col items-center gap-2 text-center lg:flex-row lg:gap-5 lg:text-start" :aria-label="`مشاهدهٔ استوری ${item.title}`" @click="open(i, $event)">
          <span
            class="grid size-[76px] shrink-0 place-items-center rounded-full border-[3px] p-[3px] transition-transform duration-300 group-hover:scale-[1.04] md:size-[96px] xl:size-[116px] xl:border-4 xl:p-1"
            :class="seen.has(i) ? 'border-ink/20' : 'border-primary-deep'"
          >
            <span class="grid size-full place-items-center overflow-hidden rounded-full" :style="{ background: `radial-gradient(circle at 50% 35%, #fff8, transparent 70%), ${item.tint}` }">
              <img :src="item.image" alt="" class="size-[86%] object-contain" />
            </span>
          </span>
          <span>
            <span class="block max-w-[7.5em] text-[12px] leading-[1.6] font-bold md:text-[14px] lg:max-w-none xl:text-[18px]">{{ item.title }}</span>
            <span class="mt-1 hidden text-[13px] text-ink-muted lg:block xl:mt-2 xl:text-[14px]">{{ item.time }}</span>
          </span>
        </button>
      </li>
    </ul>

    <Teleport to="body">
      <Transition enter-active-class="transition-opacity duration-200" enter-from-class="opacity-0" leave-active-class="transition-opacity duration-150" leave-to-class="opacity-0">
        <div v-if="story && current" class="fixed inset-0 z-[60] grid place-items-center bg-black/85 p-0 sm:p-6" @click.self="close">
          <div
            ref="dialog"
            role="dialog"
            aria-modal="true"
            :aria-label="`استوری ${story.title}`"
            tabindex="-1"
            class="relative flex h-full w-full flex-col overflow-hidden bg-[#111] text-white outline-none sm:h-[min(760px,92vh)] sm:max-w-[430px] sm:rounded-[28px]"
            @keydown="onKey"
            @pointerdown="paused = true"
            @pointerup="paused = false"
            @pointerleave="paused = false"
          >
            <div class="absolute inset-x-3 top-3 z-20 flex gap-1.5" aria-hidden="true">
              <span v-for="(_, i) in slides" :key="i" class="h-[3px] flex-1 overflow-hidden rounded-full bg-white/30">
                <span class="block h-full origin-right rounded-full bg-white" :style="{ transform: `scaleX(${i < slide ? 1 : i === slide ? Math.min(1, progress) : 0})` }" />
              </span>
            </div>
            <div class="absolute inset-x-3 top-7 z-20 flex items-center gap-3">
              <span class="grid size-10 place-items-center overflow-hidden rounded-full ring-2 ring-white/70" :style="{ background: story.tint }"><img :src="story.image" alt="" class="size-[85%] object-contain" /></span>
              <span class="text-[14px] font-bold">{{ story.title }}</span>
              <span class="text-[12px] text-white/60">{{ story.time }}</span>
              <button type="button" class="ms-auto grid size-10 place-items-center rounded-full bg-white/10 hover:bg-white/20" :aria-label="paused ? 'ادامه' : 'توقف'" @click.stop="paused = !paused" @pointerdown.stop @pointerup.stop>
                <AppIcon :name="paused ? 'play' : 'pause'" :size="18" />
              </button>
              <button type="button" class="grid size-10 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label="بستن" @click.stop="close" @pointerdown.stop @pointerup.stop>
                <AppIcon name="close" :size="20" />
              </button>
            </div>

            <Transition mode="out-in" :enter-active-class="reduce ? '' : 'transition duration-300'" enter-from-class="opacity-0 scale-[0.97]" :leave-active-class="reduce ? '' : 'transition duration-150'" leave-to-class="opacity-0">
              <div :key="`${openIndex}-${slide}`" class="flex flex-1 flex-col" :style="{ background: `radial-gradient(120% 70% at 50% 30%, ${story.tint}, #1a1a1a 75%)` }">
                <div class="grid flex-1 place-items-center px-8 pt-24"><img :src="current.image" alt="" class="max-h-[46vh] w-full object-contain drop-shadow-2xl" /></div>
                <div class="relative z-20 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-6 pt-10 pb-8">
                  <p class="text-[20px] font-black">{{ current.title }}</p>
                  <p class="mt-2 text-[14px] leading-[2] text-white/80">{{ current.text }}</p>
                  <SmartLink :to="current.cta.href" class="mt-5 flex h-12 items-center justify-center gap-2 rounded-control bg-primary text-[14px] font-bold text-on-primary" @click="close" @pointerdown.stop @pointerup.stop>
                    {{ current.cta.label }} <AppIcon name="arrow-left" :size="18" />
                  </SmartLink>
                </div>
              </div>
            </Transition>

            <button type="button" class="absolute inset-y-24 right-0 z-10 w-1/3" :aria-label="`اسلاید قبلی (${toFaDigits(slide + 1)} از ${toFaDigits(slides.length)})`" @click="prev" />
            <button type="button" class="absolute inset-y-24 left-0 z-10 w-1/3" aria-label="اسلاید بعدی" @click="next" />
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>
