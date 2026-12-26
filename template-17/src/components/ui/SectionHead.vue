<script setup lang="ts">
import { RichText } from '@templates/core'
import { vReveal } from '@/directives/reveal'
import AppIcon from './AppIcon.vue'

withDefaults(defineProps<{ kicker?: string; icon?: string; title: string; text?: string; as?: string }>(), { kicker: '', icon: 'grid', text: '', as: 'h2' })
</script>

<template>
  <div v-reveal class="max-w-165">
    <p v-if="kicker" class="flex items-center gap-2 text-[0.85rem] font-bold text-accent"><AppIcon :name="icon" :size="18" />{{ kicker }}<i class="ms-0.5 h-px w-11 bg-accent/55" /></p>
    <component :is="as" class="mt-1.5 text-[1.6rem] leading-[1.5] font-extrabold text-balance md:text-[2.4rem]"><RichText :text="title" /></component>
    <p v-if="text" class="mt-2 text-ink-muted">{{ text }}</p>
  </div>
</template>
