<script setup lang="ts">
import { SmartLink } from '@templates/core'
import AppIcon from './AppIcon.vue'

/** gold: main action · dark: slate · line: outlined gold («مشاهده همه») */
withDefaults(defineProps<{ to?: string; label: string; tone?: 'gold' | 'dark' | 'line'; icon?: string; size?: 'md' | 'lg' }>(), { to: '', tone: 'gold', icon: 'arrow-left', size: 'lg' })
</script>

<template>
  <component
    :is="to ? SmartLink : 'button'" :to="to || undefined" :type="to ? undefined : 'button'"
    class="group inline-flex items-center justify-center gap-2.5 rounded-btn font-bold transition-[background-color,filter,border-color]"
    :class="[
      size === 'lg' ? 'h-12 px-7 text-base' : 'h-11 px-5 text-sm',
      tone === 'gold' && 'bg-primary text-on-primary hover:brightness-95',
      tone === 'dark' && 'bg-accent text-on-accent hover:brightness-125',
      tone === 'line' && 'border border-primary text-gold-ink hover:bg-highlight',
    ]"
  >
    {{ label }}<AppIcon v-if="icon" :name="icon" :size="20" class="transition-transform" :class="icon === 'arrow-left' && 'group-hover:-translate-x-1'" />
  </component>
</template>
