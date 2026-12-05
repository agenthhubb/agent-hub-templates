<script setup lang="ts">
import { SmartLink } from '@templates/core'
import SparkleStar from '@/components/decor/SparkleStar.vue'
import SwirlRings from '@/components/decor/SwirlRings.vue'
import ThemeDonut from '@/components/decor/ThemeDonut.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import type { CtaBannerProps } from '.'

defineProps<CtaBannerProps>()
const rows = [
  { letters: 'E', size: 56 },
  { letters: 'F P', size: 36 },
  { letters: 'T O Z', size: 26 },
  { letters: 'L P E D', size: 19 },
  { letters: 'P E C F D', size: 14 },
]
</script>

<template>
  <section class="page-container">
    <div class="relative isolate grid overflow-hidden rounded-panel bg-primary text-on-primary lg:grid-cols-[1.15fr_1fr]">
      <SwirlRings class="absolute -bottom-72 left-[-12%] -z-10 w-[820px] text-white/[0.09]" />
      <SparkleStar :size="24" twinkle class="absolute top-10 left-[45%] text-white" />
      <div class="p-7 md:p-12 xl:p-16">
        <SectionHeading :title="title" tone="light" as="h2" />
        <p class="mt-5 max-w-xl text-[14px] leading-[2.1] opacity-85 md:text-[15px]">{{ text }}</p>
        <ul class="mt-6 space-y-3">
          <li v-for="feature in features" :key="feature" class="flex items-center gap-3 text-[14px] font-medium md:text-[15px]">
            <span class="grid size-7 shrink-0 place-items-center rounded-full bg-surface text-accent"><AppIcon name="check" :size="16" /></span>
            {{ feature }}
          </li>
        </ul>
        <div class="mt-8 flex flex-wrap gap-3">
          <SmartLink :to="primary.href" class="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-7 text-[15px] font-bold text-canvas transition hover:opacity-90">
            <AppIcon name="calendar" :size="20" />
            {{ primary.label }}
          </SmartLink>
          <SmartLink :to="secondary.href" class="inline-flex h-12 items-center gap-2 rounded-full bg-surface/70 px-6 text-[15px] font-bold text-ink transition hover:bg-surface">
            <AppIcon name="phone" :size="19" />
            {{ secondary.label }}
          </SmartLink>
        </div>
      </div>
      <div class="relative flex items-center justify-center px-7 pb-10 lg:p-12">
        <ThemeDonut class="absolute top-6 right-8 w-16 md:w-20" />
        <div class="w-full max-w-[340px] rotate-[-3deg] rounded-promo bg-surface p-8 text-center text-ink shadow-float" aria-hidden="true">
          <p v-for="row in rows" :key="row.letters" class="font-sans leading-[1.35] font-black tracking-[0.3em]" :style="{ fontSize: `${row.size}px` }" dir="ltr">
            {{ row.letters }}
          </p>
          <div class="mx-auto mt-5 h-1.5 w-24 rounded-full bg-rating/80" />
        </div>
      </div>
    </div>
  </section>
</template>
