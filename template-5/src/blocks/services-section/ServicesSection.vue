<script setup lang="ts">
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import TailButton from '@/components/ui/TailButton.vue'
import { toFaDigits } from '@templates/core'
import type { ServicesSectionProps } from '.'

defineProps<ServicesSectionProps>()

const index = (i: number) => toFaDigits(String(i + 1).padStart(2, '0'))
</script>

<template>
  <section class="page-container">
    <header class="max-w-3xl">
      <SectionTitle :title="title" />
      <p v-if="text" class="mt-3 text-justify text-[13.5px] leading-[2.05] text-ink/75 md:text-[14.5px]">{{ text }}</p>
    </header>

    <ul class="mt-7 grid gap-4 sm:grid-cols-2 md:mt-9 md:gap-6 xl:grid-cols-3">
      <li
        v-for="(s, i) in items"
        :id="s.id || undefined"
        :key="s.id || s.title"
        class="group relative flex scroll-mt-32 flex-col overflow-hidden rounded-card bg-surface p-5 shadow-soft ring-1 ring-line transition-shadow duration-300 hover:shadow-card md:p-7"
      >
        <span class="pointer-events-none absolute -end-10 -top-10 size-32 rounded-full bg-mint/45" aria-hidden="true" />
        <span class="absolute end-5 top-5 text-[13px] font-black text-mint-deep tabular-nums md:end-7 md:top-7 md:text-[14px]" aria-hidden="true">{{ index(i) }}</span>

        <span class="relative grid size-[62px] place-items-center rounded-full bg-mint text-primary-deep ring-[6px] ring-mint-line/60 transition-transform duration-300 group-hover:-translate-y-0.5 md:size-[70px]" aria-hidden="true">
          <AppIcon :name="s.icon" :size="34" />
        </span>
        <h3 class="relative mt-5 text-[16px] font-black text-heading md:text-[18px]">{{ s.title }}</h3>
        <p class="relative mt-2 mb-5 text-[12.5px] leading-[2] text-ink/70 md:text-[13.5px]">{{ s.text }}</p>
        <TailButton v-if="s.href && linkLabel" class="relative mt-auto self-start" :label="linkLabel" :href="s.href" size="sm" :aria-label="`${linkLabel}: ${s.title}`" />
      </li>
    </ul>
  </section>
</template>
