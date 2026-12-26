<script setup lang="ts">
import { SmartLink } from '@templates/core'
import AppIcon from '@/components/ui/AppIcon.vue'
import BrandMark from '@/components/ui/BrandMark.vue'
import type { AppStripProps } from '.'

defineProps<AppStripProps>()
</script>

<template>
  <section class="inner">
    <div class="relative flex flex-col items-center justify-between gap-6 overflow-hidden rounded-panel bg-mist px-6 py-8 max-md:text-center md:flex-row md:px-12">
      <BrandMark class="absolute -bottom-16 start-[38%] h-52 text-ink opacity-[0.07]" />
      <div class="relative"><h2 class="text-2xl font-extrabold">{{ title }}</h2><p class="mt-2 leading-8 text-ink-muted">{{ text }}</p></div>
      <div class="relative flex flex-wrap justify-center gap-3"><SmartLink v-for="b in buttons" :key="b.label" :to="b.href" class="inline-flex h-13 items-center gap-3 rounded-btn border border-line bg-surface px-6 font-bold transition-colors hover:border-primary"><AppIcon :name="b.icon" :size="23" class="text-gold-ink" />{{ b.label }}</SmartLink></div>
    </div>
  </section>
</template>
