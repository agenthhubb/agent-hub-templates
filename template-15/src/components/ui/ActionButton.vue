<script setup lang="ts">
import { SmartLink } from '@templates/core'
withDefaults(defineProps<{ to: string; variant?: 'primary' | 'outline' }>(), { variant: 'primary' })
</script>

<template>
  <SmartLink
    :to="to"
    class="inline-flex h-11 items-center justify-center gap-2 rounded-btn px-5 text-[15px] font-medium whitespace-nowrap transition"
    :class="variant === 'primary' ? 'bg-primary text-on-primary hover:bg-primary/90' : 'border border-line-strong bg-surface shadow-[0_1px_2px_rgb(0_0_0/0.06)] hover:bg-mist'"
  >
    <slot />
  </SmartLink>
</template>
