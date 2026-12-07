<script setup lang="ts">
import { SmartLink } from '@templates/core'
import CircleArrow from '@/components/ui/CircleArrow.vue'
import NotchedPanel from '@/components/ui/NotchedPanel.vue'
import TrianglePattern from '@/components/ui/TrianglePattern.vue'
import type { Notch } from '@/composables/notch'
import type { PromoBannersProps } from '.'

defineProps<PromoBannersProps>()

/* the round arrow (48px) sits in a bite 7px wider than itself */
const CIRCLE = 48
const trioNotch = (_w: number, h: number): Notch => ({ edge: 'left', at: h / 2, radius: CIRCLE / 2 + 7, fillet: 10 })
const duoNotch = (w: number): Notch => ({ edge: 'top', at: Math.min(69, w * 0.13), radius: CIRCLE / 2 + 7, fillet: 10 })
const fill = (bg: string) => bg || 'var(--theme-primary)'
const arrowStyle = (btn: string) => ({ background: btn || 'var(--theme-accent)' })
</script>

<template>
  <section class="page-container">
    <!-- ── three banners, arrow on the left edge ─────────────── -->
    <ul
      v-if="layout === 'trio'"
      class="scrollbar-none grid snap-x snap-mandatory gap-x-12 pt-14 max-md:-mx-(--page-gutter) max-md:auto-cols-[min(78%,361px)] max-md:grid-flow-col max-md:overflow-x-auto max-md:ps-(--page-gutter) max-md:pe-[calc(var(--page-gutter)+24px)] max-md:pb-2 md:grid-cols-3 md:gap-x-12 md:pe-6 lg:gap-x-[6.5%] xl:pt-[60px]"
    >
      <li v-for="(b, i) in items" :key="i" class="@container snap-start max-md:scroll-ms-(--page-gutter)">
        <SmartLink :to="b.href" class="group block" :aria-label="`${b.title} — ${b.text}`">
          <NotchedPanel :notch="trioNotch" :fill="fill(b.background)" :radius="24" class="aspect-[361/194]">
            <span class="absolute inset-0 overflow-hidden rounded-[24px]" aria-hidden="true">
              <TrianglePattern class="absolute start-[3%] top-[4%] h-[52%] w-[30%] text-white/35" :gap="18" down />
            </span>
            <img :src="b.image" alt="" loading="lazy" class="promo-art pointer-events-none absolute bottom-[42%] left-[15%] w-[70%] transition-transform duration-500 ease-out group-hover:-translate-y-1.5" />
            <span class="absolute inset-x-0 bottom-[10%] flex justify-center px-[8%]">
              <span class="relative ps-3 text-white">
                <span class="absolute inset-y-0.5 start-0 w-1 rounded-full bg-accent @min-[300px]:w-[5px]" aria-hidden="true" />
                <span class="block text-[clamp(15px,5.9cqw,22px)] leading-[1.45] font-black whitespace-nowrap">{{ b.title }}</span>
                <span class="block text-[clamp(10.5px,3.5cqw,13px)] leading-[1.6] text-white/90">{{ b.text }}</span>
              </span>
            </span>
            <CircleArrow class="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 text-white shadow-soft transition-transform duration-200 group-hover:-translate-x-[60%]" :size="CIRCLE" :style="arrowStyle(b.button)" />
          </NotchedPanel>
        </SmartLink>
      </li>
    </ul>

    <!-- ── two wide banners, arrow on the top edge ─────────────── -->
    <ul v-else class="grid gap-x-10 gap-y-16 pt-10 md:grid-cols-2 lg:px-[3.5%] xl:gap-x-[118px]">
      <li v-for="(b, i) in items" :key="i" class="@container">
        <SmartLink :to="b.href" class="group block" :aria-label="`${b.title} — ${b.text}`">
          <NotchedPanel :notch="duoNotch" :fill="fill(b.background)" :radius="24" class="aspect-[522/194]">
            <span class="absolute inset-0 overflow-hidden rounded-[24px]" aria-hidden="true">
              <TrianglePattern class="absolute start-[2%] bottom-[2%] h-[62%] w-[34%] text-white/35" :gap="18" />
            </span>
            <img :src="b.image" alt="" loading="lazy" class="promo-art pointer-events-none absolute start-[3%] bottom-[16%] w-[37%] transition-transform duration-500 ease-out group-hover:-translate-y-1.5" />
            <span class="absolute inset-y-0 start-[44%] end-[6%] flex items-center">
              <span class="relative ps-3 text-white">
                <span class="absolute inset-y-0.5 start-0 w-1 rounded-full bg-accent @min-[400px]:w-[5px]" aria-hidden="true" />
                <span class="block text-[clamp(15px,4.3cqw,23px)] leading-[1.45] font-black">{{ b.title }}</span>
                <span class="block text-[clamp(10.5px,2.55cqw,13.5px)] leading-[1.6] text-white/90">{{ b.text }}</span>
              </span>
            </span>
            <CircleArrow
              icon="arrow-up-left"
              class="absolute top-0 -translate-x-1/2 -translate-y-1/2 text-white shadow-soft transition-transform duration-200 group-hover:-translate-y-[60%]"
              :style="[arrowStyle(b.button), { left: 'min(69px, 13%)' }]"
              :size="CIRCLE"
            />
          </NotchedPanel>
        </SmartLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.promo-art {
  filter: drop-shadow(0 14px 16px rgb(0 0 0 / 0.22));
}
</style>
