<script setup lang="ts">
import { RichText } from '@templates/core'
import type { RichTextBlockProps } from '.'

defineProps<RichTextBlockProps>()
</script>

<template>
  <section class="page-container max-w-3xl">
    <RichText as="h2" :text="title" class="text-2xl" />
    <p v-for="(p, i) in paragraphs" :key="i" class="mt-4 leading-8 text-ink-muted">{{ p }}</p>
  </section>
</template>
