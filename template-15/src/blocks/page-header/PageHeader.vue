<script setup lang="ts">
import { RichText } from '@templates/core'
import ActionButton from '@/components/ui/ActionButton.vue'
import SectionBadge from '@/components/ui/SectionBadge.vue'
import type { PageHeaderProps } from '.'

defineProps<PageHeaderProps>()
</script>

<template>
  <section class="border-b border-line">
    <div class="rail relative isolate overflow-hidden px-5 py-14 text-center md:py-24">
      <div class="paper-dots fade-in absolute inset-0 -z-10" aria-hidden="true" />
      <SectionBadge :label="badge" :icon="badgeIcon" class="bg-canvas" />
      <h1 class="text-balance mx-auto mt-6 max-w-3xl text-[2rem] leading-[1.4] font-extrabold md:text-5xl md:leading-[1.35]"><RichText :text="title" /></h1>
      <p v-if="text" class="mx-auto mt-5 max-w-2xl text-[16px] leading-8 text-ink-muted md:text-lg md:leading-9">{{ text }}</p>
      <ActionButton v-if="buttonLabel" :to="buttonHref" class="mt-8">{{ buttonLabel }}</ActionButton>
    </div>
  </section>
</template>

<style scoped>
.fade-in { mask-image: radial-gradient(ellipse at 50% 45%, transparent 35%, #000 100%); }
</style>
