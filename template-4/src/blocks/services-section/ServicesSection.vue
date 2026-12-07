<script setup lang="ts">
import { SmartLink } from '@templates/core'
import { ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import MixedText from '@/components/ui/MixedText.vue'
import NotchedPanel from '@/components/ui/NotchedPanel.vue'
import PagerDots from '@/components/ui/PagerDots.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import TrianglePattern from '@/components/ui/TrianglePattern.vue'
import type { Notch } from '@/composables/notch'
import { usePagedCarousel } from '@/composables/usePagedCarousel'
import type { ServicesSectionProps } from '.'

defineProps<ServicesSectionProps>()

/* the icon circle (65px) sits on the top edge, 75px from the left, in a bite 7px wider */
const BADGE = 65
const notch = (w: number): Notch => ({ edge: 'top', at: Math.min(75, w * 0.2), radius: BADGE / 2 + 7, fillet: 12 })
const cardFill = (bg: string) => bg || 'var(--theme-primary)'
const badgeFill = (badge: string, bg: string) => badge || `color-mix(in srgb, ${bg || 'var(--theme-primary)'} 45%, #000)`

const track = ref<HTMLElement | null>(null)
const { pages, page, go } = usePagedCarousel(track)
</script>

<template>
  <section class="page-container">
    <SectionTitle :title="title" />

    <div class="mt-2 grid grid-cols-[minmax(0,1fr)] items-center gap-x-[5%] gap-y-6" :class="layout === 'carousel' ? 'lg:grid-cols-[minmax(0,420fr)_minmax(0,830fr)]' : ''">
      <p v-if="text" class="mt-4 text-justify text-[14px] leading-[2] text-ink/80 md:text-[15.5px]" :class="layout === 'grid' && 'max-w-3xl'"><MixedText :text="text" /></p>

      <div class="min-w-0">
        <ul
          ref="track"
          :class="
            layout === 'carousel'
              ? 'scrollbar-none -mx-2 scroll-px-2 grid snap-x snap-mandatory auto-cols-[min(86%,373px)] grid-flow-col gap-5 overflow-x-auto scroll-smooth px-2 pt-12 pb-3 md:auto-cols-[calc((100%-2.5rem)/2)] md:gap-10 xl:auto-cols-[calc((100%-63px)/2)] xl:gap-[63px]'
              : 'grid gap-x-6 gap-y-14 pt-12 sm:grid-cols-2 xl:grid-cols-4'
          "
        >
          <li v-for="s in items" :id="layout === 'grid' ? s.id : undefined" :key="s.id" class="@container snap-start scroll-mt-28">
            <NotchedPanel :notch="notch" :radius="22" :fill="cardFill(s.background)" class="flex min-h-[218px] flex-col px-5 pt-10 pb-5 text-white md:min-h-[235px] md:px-[26px] md:pt-[46px] md:pb-[18px]">
              <span class="absolute inset-0 overflow-hidden rounded-[22px]" aria-hidden="true">
                <TrianglePattern class="absolute end-[3%] bottom-0 h-[26%] w-[38%] text-white/30" :gap="17" />
              </span>
              <span
                class="absolute top-0 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-white shadow-soft"
                :style="{ left: `min(75px, 20%)`, width: `${BADGE}px`, height: `${BADGE}px`, background: badgeFill(s.badge, s.background) }"
                aria-hidden="true"
              >
                <AppIcon :name="s.icon" :size="38" />
              </span>
              <h3 class="relative ps-3 text-[17px] leading-[1.5] font-black md:text-[20px]">
                <span class="absolute inset-y-1 start-0 w-[5px] rounded-full bg-accent" aria-hidden="true" />
                <MixedText :text="s.title" />
              </h3>
              <p class="mt-2.5 text-[12.5px] leading-[1.95] text-white/95 md:text-[13.5px]"><MixedText :text="s.text" /></p>
              <SmartLink
                :to="linkHref || s.href"
                class="group relative mt-auto inline-flex h-10 items-center gap-2.5 self-start rounded-full border border-white/85 ps-4 pe-1.5 pt-px text-[13px] transition hover:bg-white/15 md:h-[46px] md:ps-5 md:pe-2 md:text-[14px]"
                :aria-label="`${linkLabel} ${s.title}`"
              >
                {{ linkLabel }}
                <span class="grid size-6 place-items-center rounded-full bg-white transition-transform group-hover:-translate-x-0.5" :style="{ color: badgeFill(s.badge, s.background) }">
                  <AppIcon name="arrow-left" :size="14" />
                </span>
              </SmartLink>
            </NotchedPanel>
          </li>
        </ul>
        <PagerDots v-if="layout === 'carousel'" class="mt-3 md:mt-5" :count="pages" :current="page" tone="primary" @go="go" />
      </div>
    </div>
  </section>
</template>
