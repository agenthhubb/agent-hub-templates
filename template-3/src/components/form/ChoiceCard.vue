<script setup lang="ts">
import AppIcon from '@/components/ui/AppIcon.vue'
import type { IconName } from '@/components/ui/icons'

/** A radio option drawn as a card (shipping / payment). */
defineProps<{ name: string; value: string; title: string; text?: string; meta?: string; icon?: IconName }>()
const model = defineModel<string>()
</script>

<template>
  <label
    class="relative flex cursor-pointer items-center gap-3 rounded-control border p-4 transition md:gap-4"
    :class="model === value ? 'border-primary bg-primary-pale/60' : 'border-line bg-surface hover:border-ink/20'"
  >
    <input v-model="model" type="radio" class="peer sr-only" :name="name" :value="value" />
    <span
      class="grid size-5 shrink-0 place-items-center rounded-full border-2 transition peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2"
      :class="model === value ? 'border-primary' : 'border-ink-muted/40'"
      aria-hidden="true"
    >
      <span v-if="model === value" class="size-2.5 rounded-full bg-primary" />
    </span>
    <span v-if="icon" class="grid size-11 shrink-0 place-items-center rounded-chip bg-mist"><AppIcon :name="icon" :size="22" /></span>
    <span class="min-w-0 flex-1">
      <span class="block text-[14px] font-bold md:text-[15px]">{{ title }}</span>
      <span v-if="text" class="mt-0.5 block text-[12px] leading-[1.8] text-ink-muted md:text-[13px]">{{ text }}</span>
    </span>
    <span v-if="meta" class="shrink-0 text-[13px] font-bold whitespace-nowrap">{{ meta }}</span>
  </label>
</template>
