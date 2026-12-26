<script setup lang="ts">
import { SmartLink } from '@templates/core'
import ServiceArt from '@/components/art/ServiceArt.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import type { ServiceCardsProps } from '.'

defineProps<ServiceCardsProps>()
</script>

<template>
  <section class="inner">
    <SectionTitle v-if="title" :title="title" />
    <ul class="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
      <li v-for="s in items" :key="s.title">
        <SmartLink :to="s.href" class="service group relative flex h-full min-h-32 overflow-hidden rounded-box border border-line-soft bg-surface p-4 transition-[border-color,box-shadow] hover:border-gold-line hover:shadow-card lg:min-h-56 lg:flex-col lg:p-5">
          <div class="relative z-1 max-lg:w-[58%]"><h3 class="flex items-center justify-between gap-2 text-lg font-extrabold">{{ s.title }}<AppIcon name="arrow-left" :size="20" class="text-gold-ink transition-transform group-hover:-translate-x-1 max-lg:hidden" /></h3><p class="mt-1.5 text-sm leading-7 text-ink-muted">{{ s.text }}</p></div>
          <img v-if="s.image" :src="s.image" alt="" class="absolute end-4 bottom-0 h-24 w-32 object-contain object-bottom" loading="lazy" />
          <ServiceArt v-else :name="s.art" class="absolute end-4 -bottom-1 h-24 w-auto transition-transform duration-300 group-hover:-translate-y-1.5 lg:h-28" />
        </SmartLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.service { background-image: radial-gradient(circle at 0% 100%, color-mix(in srgb, var(--theme-primary) 26%, transparent), transparent 62%); }
</style>
