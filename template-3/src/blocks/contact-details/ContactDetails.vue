<script setup lang="ts">
import { SmartLink } from '@templates/core'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { ContactDetailsProps } from '.'

defineProps<ContactDetailsProps>()
</script>

<template>
  <section class="page-container">
    <div class="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] xl:gap-8">
      <ul class="grid gap-3 sm:grid-cols-2 md:gap-4">
        <li v-for="c in cards" :key="c.title">
          <component :is="c.href ? SmartLink : 'div'" :to="c.href || undefined" class="flex h-full items-center gap-4 rounded-card bg-surface p-5 shadow-soft ring-1 ring-line/60 transition" :class="c.href && 'hover:-translate-y-0.5 hover:shadow-card'">
            <span class="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-on-primary"><AppIcon :name="c.icon" :size="22" /></span>
            <span class="min-w-0">
              <span class="block text-[12px] text-ink-muted">{{ c.title }}</span>
              <span class="mt-1 block text-[14px] font-bold break-words md:text-[15px]" dir="auto">{{ c.value }}</span>
            </span>
          </component>
        </li>
      </ul>
      <div class="relative min-h-[280px] overflow-hidden rounded-panel shadow-card">
        <img :src="mapImage" alt="نقشهٔ موقعیت فروشگاه" loading="lazy" class="absolute inset-0 size-full object-cover" />
        <div class="absolute inset-x-4 bottom-4 flex items-start gap-3 rounded-card bg-surface/95 p-4 shadow-float backdrop-blur md:inset-x-6 md:bottom-6">
          <AppIcon name="map-pin" :size="22" class="mt-0.5 shrink-0 text-primary" />
          <p class="text-[13px] leading-[2] font-medium md:text-[14px]">{{ address }}</p>
          <SmartLink v-if="mapLink" :to="mapLink" class="ms-auto shrink-0 self-center rounded-chip bg-accent px-4 py-2 text-[12px] font-bold text-on-accent">مسیریابی</SmartLink>
        </div>
      </div>
    </div>
  </section>
</template>
