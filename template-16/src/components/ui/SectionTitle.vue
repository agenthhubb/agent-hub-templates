<script setup lang="ts">
import { RichText } from '@templates/core'
withDefaults(defineProps<{ title: string; text?: string; as?: string }>(), { text: '', as: 'h2' })
</script>

<template>
  <div class="text-center">
    <component :is="as" class="text-balance text-[1.5rem] leading-[1.5] font-black md:text-[1.75rem]"><RichText :text="title" /></component>
    <p v-if="text" class="mx-auto mt-2 max-w-2xl leading-8 text-ink-muted">{{ text }}</p>
  </div>
</template>
