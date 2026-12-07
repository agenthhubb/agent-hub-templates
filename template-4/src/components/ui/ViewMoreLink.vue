<script setup lang="ts">
import { SmartLink } from '@templates/core'
import AppIcon from './AppIcon.vue'

/** "مشاهده همه": an outlined pill with a small orange arrow circle at the end. `light` for coloured panels. */
withDefaults(defineProps<{ label: string; href: string; tone?: 'default' | 'light' }>(), { tone: 'default' })
</script>

<template>
  <SmartLink
    :to="href"
    class="group inline-flex h-10 shrink-0 items-center gap-2.5 rounded-full border ps-4 pe-2 text-[13px] whitespace-nowrap transition md:h-[50px] md:ps-5 md:pe-2.5 md:text-[15px]"
    :class="tone === 'light' ? 'border-white/85 text-white hover:bg-white/10' : 'border-ink/70 text-ink hover:border-heading hover:bg-heading hover:text-on-primary'"
  >
    {{ label }}
    <span class="grid size-[22px] place-items-center rounded-full bg-accent text-on-accent transition-transform duration-200 group-hover:-translate-x-0.5 md:size-6">
      <AppIcon name="arrow-left" :size="14" />
    </span>
  </SmartLink>
</template>
