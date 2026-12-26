<script setup lang="ts">
import { RichText } from '@templates/core'
import { ref } from 'vue'
import FeatureScene from '@/components/scenes/FeatureScene.vue'
import ActionButton from '@/components/ui/ActionButton.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionBadge from '@/components/ui/SectionBadge.vue'
import { clamp01, prefersReducedMotion, useScrollFrame } from '@/composables/useScrollFrame'
import type { FeatureTourProps } from '.'

defineProps<FeatureTourProps>()
const sections = ref<HTMLElement[]>([])
const active = ref(0)
/** how far each section has been read, 0…1: from entering the window to leaving through its top */
const read = ref<number[]>([])

useScrollFrame(() => {
  const start = window.innerHeight * 0.82
  const rects = sections.value.map((el) => el.getBoundingClientRect())
  read.value = rects.map((r) => clamp01((start - r.top) / (start + r.height - 96)))
  active.value = Math.max(0, rects.filter((r) => r.top <= 97).length - 1)
})

function go(i: number) {
  const el = sections.value[i]
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 60, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}
</script>

<template>
  <section class="border-b border-line">
    <div class="rail">
      <div class="flex flex-col gap-6 border-b border-line px-5 py-10 md:px-8 md:py-16 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <SectionBadge :label="badge" :icon="badgeIcon" />
          <h2 class="text-balance mt-6 max-w-lg text-[1.75rem] leading-[1.45] font-extrabold md:text-[2.25rem]"><RichText :text="title" /></h2>
        </div>
        <div class="flex max-w-lg flex-col items-start gap-5 lg:items-end">
          <p class="text-[15px] leading-8 text-ink-muted lg:text-end">{{ text }}</p>
          <ActionButton v-if="buttonLabel" :to="buttonHref" variant="outline">{{ buttonLabel }}<AppIcon name="arrow-left" :size="17" /></ActionButton>
        </div>
      </div>

      <!-- phones: the current title and one bar per feature stay under the header -->
      <div class="sticky top-(--header-h) z-20 border-b border-line bg-canvas px-4 py-3 lg:hidden" aria-hidden="true">
        <b class="text-[15px] font-bold text-primary">{{ items[active]?.label }}</b>
        <div class="mt-2 flex gap-1.5"><i v-for="(item, i) in items" :key="item.label" class="h-1 flex-1 overflow-hidden rounded-full bg-mist-strong"><i class="block h-full origin-right bg-primary" :style="{ transform: `scaleX(${i < active ? 1 : i === active ? read[i] : 0})` }" /></i></div>
      </div>

      <div class="lg:grid lg:grid-cols-[20rem_minmax(0,1fr)]">
        <nav class="hidden px-8 pt-40 pb-16 lg:block" aria-label="فهرست امکانات">
          <ol class="sticky top-28 flex flex-col gap-8">
            <li v-for="(item, i) in items" :key="item.label" class="relative">
              <i class="absolute -start-[33px] top-0 h-full w-0.5 bg-ink transition-opacity duration-300" :class="i === active ? 'opacity-100' : 'opacity-0'" aria-hidden="true" />
              <button type="button" class="w-full pb-3 text-start text-[19px] leading-8 font-medium transition duration-300" :class="i === active ? 'text-primary' : 'opacity-50 hover:opacity-80'" :aria-current="i === active || undefined" @click="go(i)">{{ item.label }}</button>
              <span class="block h-px bg-line"><i class="block h-full origin-right" :class="i === active ? 'bg-primary' : 'bg-line-strong'" :style="{ transform: `scaleX(${i < active ? 1 : i === active ? read[i] : 0})` }" /></span>
            </li>
          </ol>
        </nav>

        <div class="pb-10 md:pb-16">
          <article v-for="item in items" :key="item.label" ref="sections" class="pt-10 md:pt-24 lg:pt-40">
            <div class="border-y border-line bg-[#efefef] lg:border-s">
              <img v-if="item.image" :src="item.image" alt="" loading="lazy" class="aspect-video w-full object-cover" />
              <FeatureScene v-else :scene="item.scene" />
            </div>
            <div class="flex flex-col gap-3 px-5 pt-7 md:flex-row md:gap-12 md:px-8 md:pt-9">
              <h3 class="shrink-0 text-2xl leading-[1.5] font-extrabold text-primary md:w-60 md:text-[1.75rem]">{{ item.title }}</h3>
              <p class="max-w-2xl text-base leading-8 whitespace-pre-line text-ink-muted md:text-[18px] md:leading-9">{{ item.text }}</p>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
