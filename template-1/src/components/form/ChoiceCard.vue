<script setup lang="ts">
import AppIcon from '@/components/ui/AppIcon.vue'
import type { IconName } from '@/components/ui/icons'

/** A radio option drawn as a card (shipping / payment / exam type). */
defineProps<{ name: string; value: string; title: string; text?: string; meta?: string; icon?: IconName }>()
const model = defineModel<string>()
</script>

<template>
  <label
    class="relative flex cursor-pointer items-center gap-3 rounded-control p-4 outline-2 transition md:gap-4"
    :class="model === value ? 'bg-surface shadow-card outline-primary' : 'bg-tint-soft outline-transparent hover:bg-surface'"
  >
    <input v-model="model" type="radio" class="peer sr-only" :name="name" :value="value" />
    <span
      class="grid size-5 shrink-0 place-items-center rounded-full border-2 transition peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-2"
      :class="model === value ? 'border-primary bg-primary' : 'border-ink-muted/40'"
      aria-hidden="true"
    >
      <span v-if="model === value" class="size-2 rounded-full bg-on-primary" />
    </span>
    <AppIcon v-if="icon" :name="icon" :size="24" class="shrink-0 text-primary-deep" />
    <span class="min-w-0 flex-1">
      <span class="block text-[14px] font-bold md:text-[15px]">{{ title }}</span>
      <span v-if="text" class="mt-0.5 block text-[12px] leading-[1.8] text-ink-muted md:text-[13px]">{{ text }}</span>
    </span>
    <span v-if="meta" class="shrink-0 text-[13px] font-bold whitespace-nowrap">{{ meta }}</span>
  </label>
</template>
