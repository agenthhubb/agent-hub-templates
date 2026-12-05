<script setup lang="ts">
import { SmartLink } from '@templates/core'
import type { AboutTrustProps } from '.'

defineProps<AboutTrustProps>()
</script>

<template>
  <section class="page-container flex flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-12">
    <p class="max-w-[760px] text-justify text-[13px] leading-[2.15] text-ink-muted md:text-[14px] xl:text-[15px]">{{ text }}</p>
    <ul class="flex shrink-0 justify-center gap-6 md:gap-8">
      <li v-for="badge in badges" :key="badge.label">
        <component
          :is="badge.href ? SmartLink : 'div'"
          :to="badge.href || undefined"
          class="flex w-24 flex-col items-center gap-2 rounded-card bg-surface/70 p-3 text-center transition hover:bg-surface md:w-28"
        >
          <img :src="badge.image" :alt="badge.label" class="size-16 md:size-20" loading="lazy" />
          <span class="text-[10px] leading-[1.6] text-ink-muted md:text-[11px]">{{ badge.label }}</span>
        </component>
      </li>
    </ul>
  </section>
</template>
