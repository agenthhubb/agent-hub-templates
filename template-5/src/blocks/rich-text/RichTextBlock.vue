<script setup lang="ts">
import { ProseText, RichText } from '@templates/core'
import type { RichTextBlockProps } from '.'

defineProps<RichTextBlockProps>()
</script>

<template>
  <section class="page-container">
    <div :class="width === 'narrow' && 'max-w-3xl'">
      <RichText v-if="title" as="h2" :text="title" class="mb-2 text-[20px] font-black text-heading [--emphasis:var(--theme-primary)] md:text-[26px]" />
      <ProseText :text="body" class="prose-article mt-2" />
    </div>
  </section>
</template>
