<script setup lang="ts">
import SectionHeading from '@/components/ui/SectionHeading.vue'
import type { RichTextBlockProps } from '.'

defineProps<RichTextBlockProps>()
</script>

<template>
  <section class="page-container">
    <div class="max-w-3xl" :class="align === 'center' ? 'mx-auto text-center' : ''">
      <SectionHeading :title="title" />
      <p v-for="(p, i) in paragraphs" :key="i" class="mt-5 text-justify text-[14px] leading-[2.15] text-ink-muted md:text-[15px]">{{ p }}</p>
    </div>
  </section>
</template>
