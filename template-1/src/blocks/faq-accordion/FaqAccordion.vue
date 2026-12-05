<script setup lang="ts">
import { SmartLink } from '@templates/core'
import { ref, useId } from 'vue'
import ThemeDonut from '@/components/decor/ThemeDonut.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import type { FaqAccordionProps } from '.'

defineProps<FaqAccordionProps>()
const open = ref<number | null>(0)
const uid = useId()
</script>

<template>
  <section class="page-container">
    <SectionHeading :title="title" />
    <div class="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-10">
      <ul class="space-y-3.5">
        <li v-for="(item, i) in items" :key="item.question" class="rounded-[26px] bg-tint-soft">
          <button
            :id="`${uid}-q${i}`"
            type="button"
            class="flex w-full items-center justify-between gap-4 px-5 py-4 text-start md:px-7 md:py-5"
            :aria-expanded="open === i"
            :aria-controls="`${uid}-a${i}`"
            @click="open = open === i ? null : i"
          >
            <span class="text-[14px] font-bold md:text-[16px]">{{ item.question }}</span>
            <span
              class="grid size-9 shrink-0 place-items-center rounded-chip transition-colors duration-200"
              :class="open === i ? 'bg-primary text-on-primary' : 'bg-surface text-ink'"
            >
              <AppIcon :name="open === i ? 'minus' : 'plus'" :size="18" />
            </span>
          </button>
          <div
            :id="`${uid}-a${i}`"
            role="region"
            :aria-labelledby="`${uid}-q${i}`"
            class="grid transition-[grid-template-rows] duration-300 ease-out"
            :class="open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
          >
            <p class="overflow-hidden px-5 text-[13px] leading-[2.1] text-ink-muted md:px-7 md:text-[15px]" :class="open === i ? 'pb-5' : ''">
              {{ item.answer }}
            </p>
          </div>
        </li>
      </ul>
      <aside class="relative self-start overflow-hidden rounded-panel bg-primary p-8 text-on-primary">
        <ThemeDonut class="absolute -bottom-4 -left-4 w-24 opacity-90" />
        <span class="grid size-14 place-items-center rounded-chip bg-surface text-accent [--icon-fill:var(--color-primary-muted)]">
          <AppIcon name="support" :size="34" />
        </span>
        <p class="mt-5 text-[18px] font-black">{{ support.title }}</p>
        <p class="mt-3 text-[14px] leading-[2] opacity-80">{{ support.text }}</p>
        <SmartLink :to="support.href" class="relative mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[14px] font-bold text-canvas">
          <AppIcon name="headset" :size="20" />
          {{ support.label }}
        </SmartLink>
      </aside>
    </div>
  </section>
</template>
