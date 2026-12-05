<script setup lang="ts">
import { SmartLink } from '@templates/core'
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import type { ContactInfoProps } from '.'

defineProps<ContactInfoProps>()
</script>

<template>
  <section class="page-container">
    <SectionHeading :title="title" />
    <ul class="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
      <li v-for="item in items" :key="item.title">
        <component
          :is="item.href ? SmartLink : 'div'"
          :to="item.href || undefined"
          class="flex h-full items-center gap-4 rounded-card bg-surface p-5 shadow-card transition"
          :class="item.href && 'hover:-translate-y-0.5'"
        >
          <span class="grid size-12 shrink-0 place-items-center rounded-chip bg-primary text-on-primary">
            <AppIcon :name="item.icon" :size="22" />
          </span>
          <span class="min-w-0">
            <span class="block text-[13px] text-ink-muted">{{ item.title }}</span>
            <span class="mt-1 line-clamp-2 block text-[15px] leading-[1.7] font-bold" :dir="item.icon === 'mail' ? 'ltr' : undefined">{{ item.value }}</span>
          </span>
        </component>
      </li>
    </ul>
  </section>
</template>
