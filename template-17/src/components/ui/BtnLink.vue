<script setup lang="ts">
import { SmartLink } from '@templates/core'
import AppIcon from './AppIcon.vue'

withDefaults(defineProps<{ to?: string; label: string; tone?: 'solid' | 'ghost'; icon?: string; size?: 'md' | 'lg' }>(), { to: '', tone: 'solid', icon: 'arrow-left', size: 'md' })
</script>

<template>
  <component
    :is="to ? SmartLink : 'button'" :to="to || undefined" :type="to ? undefined : 'button'"
    class="group inline-flex shrink-0 items-center justify-center gap-2 border font-bold whitespace-nowrap transition duration-250 hover:-translate-y-0.5"
    :class="[
      size === 'lg' ? 'min-h-15 rounded-box px-5 text-[1.05rem]' : 'min-h-12 rounded-btn px-4 text-[0.95rem]',
      tone === 'solid' ? 'border-primary bg-primary text-on-primary hover:shadow-[0_14px_34px_-14px_var(--theme-primary)]' : 'border-line bg-canvas/40 hover:border-accent hover:text-accent',
    ]"
  >
    {{ label }}<AppIcon v-if="icon" :name="icon" :size="size === 'lg' ? 19 : 17" class="transition-transform duration-250" :class="icon === 'arrow-down' ? 'group-hover:translate-y-0.5' : 'group-hover:-translate-x-1'" />
  </component>
</template>
