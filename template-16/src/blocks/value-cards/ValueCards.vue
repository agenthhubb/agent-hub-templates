<script setup lang="ts">
import { RichText } from '@templates/core'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { ValueCardsProps } from '.'
defineProps<ValueCardsProps>()
</script>

<template>
  <section class="inner">
    <div class="on-dark grid items-center gap-x-14 gap-y-8 rounded-panel bg-accent p-6 text-on-accent md:p-12 lg:grid-cols-[1fr_1.35fr]">
      <div><h2 class="text-balance text-2xl leading-[1.6] font-extrabold md:text-[2rem]"><RichText :text="title" /></h2><p class="mt-3 leading-8 text-on-accent/80">{{ text }}</p></div>
      <ul class="grid gap-3 sm:grid-cols-2 sm:gap-4"><li v-for="(v, i) in items" :key="v.title" class="relative overflow-hidden rounded-box bg-surface p-5 text-ink" :class="i % 2 ? 'sm:translate-y-5' : ''"><AppIcon :name="v.icon" :size="92" :stroke="1.2" class="absolute -end-4 -bottom-5 text-primary opacity-20" /><h3 class="relative font-extrabold">{{ v.title }}</h3><p class="relative mt-2 text-sm leading-7 text-ink-muted">{{ v.text }}</p></li></ul>
    </div>
  </section>
</template>
