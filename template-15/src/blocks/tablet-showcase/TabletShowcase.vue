<script setup lang="ts">
import { RichText } from '@templates/core'
import { computed, ref, useId } from 'vue'
import AppScreen from '@/components/screens/AppScreen.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import { clamp01, prefersReducedMotion, useScrollFrame } from '@/composables/useScrollFrame'
import type { TabletShowcaseProps } from '.'

const props = defineProps<TabletShowcaseProps>()
const uid = useId()
const section = ref<HTMLElement | null>(null)
const active = ref(0)
const tab = computed(() => props.tabs[active.value] ?? props.tabs[0])
const buttons = ref<HTMLButtonElement[]>([])

/** 0 when the section reaches the top of the window, 1 when its end is in view */
const progress = ref(0)
useScrollFrame(() => {
  const el = section.value
  if (!el) return
  if (prefersReducedMotion() || window.innerWidth < 768) return void (progress.value = 1)
  progress.value = clamp01(-el.getBoundingClientRect().top / Math.max(160, el.offsetHeight - window.innerHeight))
})
const tilt = computed(() => {
  const flat = clamp01(progress.value / 0.7)
  return flat === 1 && progress.value === 1 ? 'none' : `scale(${1.1 - progress.value * 0.1}) rotateX(${25 * (1 - flat)}deg)`
})

function onKey(event: KeyboardEvent) {
  const step = event.key === 'ArrowLeft' ? 1 : event.key === 'ArrowRight' ? -1 : 0
  if (!step) return
  active.value = (active.value + step + props.tabs.length) % props.tabs.length
  buttons.value[active.value]?.focus()
}
</script>

<template>
  <section ref="section" class="relative isolate overflow-x-clip border-b border-line">
    <div class="absolute inset-x-0 bottom-0 -z-20 h-64 bg-mist md:h-[550px]" aria-hidden="true" />
    <div class="paper-dots absolute inset-x-0 bottom-4 -z-10 h-48 md:bottom-72" aria-hidden="true" />
    <div class="rail p-2 md:px-20 md:py-20">
      <div class="py-16 md:py-20" style="perspective: 1000px">
        <div class="mx-auto mb-12 max-w-5xl text-center" :style="{ transform: `translateY(${progress * -100}px)` }" :class="'max-md:transform-none!'">
          <h2 class="text-balance text-3xl leading-[1.4] font-extrabold md:text-[2.25rem]"><RichText :text="title" /></h2>
          <p class="mx-auto mt-3 text-[17px] leading-8 text-ink-muted md:mb-24 md:max-w-2xl md:text-[19px]">{{ text }}</p>
        </div>

        <div class="tablet relative mx-auto w-full max-w-4xl rounded-[18px] border-4 border-[#6c6c6c] bg-bezel p-1.5 will-change-transform md:-mt-12 md:rounded-[30px] md:p-3" :style="{ transform: tilt }">
          <div class="absolute start-1/2 -top-10 flex h-10 translate-x-1/2 rounded-t-md bg-bezel p-1" role="tablist" aria-label="صفحه‌های پنل" @keydown="onKey">
            <button
              v-for="(t, i) in tabs" :id="`${uid}-tab-${i}`" :key="t.label" ref="buttons" type="button" role="tab" :aria-selected="i === active" :aria-controls="`${uid}-panel`" :tabindex="i === active ? 0 : -1"
              class="flex items-center gap-1.5 rounded-sm px-2 text-[13px] font-medium whitespace-nowrap transition-colors" :class="i === active ? 'bg-white text-black' : 'text-white hover:bg-white/10'" @click="active = i"
            >
              <i class="grid size-5 place-items-center rounded-sm" :class="i === active ? 'text-black' : 'text-white'" :style="{ background: t.color }"><AppIcon :name="t.icon" :size="15" /></i>{{ t.label }}
            </button>
          </div>
          <div :id="`${uid}-panel`" role="tabpanel" :aria-labelledby="`${uid}-tab-${active}`" class="relative aspect-[862/550] overflow-hidden rounded-[10px] bg-[#eef0f4] md:rounded-2xl">
            <Transition name="screen" mode="out-in">
              <img v-if="tab?.image" :key="`i${active}`" :src="tab.image" :alt="tab.label" class="size-full object-cover object-top" />
              <AppScreen v-else-if="tab" :key="active" :screen="tab.screen" />
            </Transition>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tablet { box-shadow: 0 0 rgb(0 0 0 / 0.3), 0 9px 20px rgb(0 0 0 / 0.29), 0 37px 37px rgb(0 0 0 / 0.26), 0 84px 50px rgb(0 0 0 / 0.15), 0 149px 60px rgb(0 0 0 / 0.04); }
@media (max-width: 47.99rem) { .tablet { box-shadow: 0 5px 12px rgb(0 0 0 / 0.28), 0 18px 24px rgb(0 0 0 / 0.18); } }
.screen-enter-active, .screen-leave-active { transition: opacity 0.18s; }
.screen-enter-from, .screen-leave-to { opacity: 0; }
</style>
