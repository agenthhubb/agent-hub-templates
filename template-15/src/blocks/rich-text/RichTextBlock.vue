<script setup lang="ts">
import { toFaDigits } from '@templates/core'
import type { RichTextBlockProps } from '.'

defineProps<RichTextBlockProps>()
</script>

<template>
  <section class="border-b border-line">
    <div class="rail lg:grid lg:grid-cols-[20rem_1fr]">
      <nav class="hidden border-e border-line p-8 lg:block" aria-label="فهرست بخش‌ها"><ol class="sticky top-24 flex flex-col gap-4 text-[15px]"><li v-for="(s, i) in sections" :key="i"><a :href="`#part-${i + 1}`" class="text-ink-muted transition-colors hover:text-primary">{{ toFaDigits(i + 1) }}. {{ s.title }}</a></li></ol></nav>
      <div class="divide-y divide-line">
        <article v-for="(s, i) in sections" :id="`part-${i + 1}`" :key="i" class="scroll-mt-20 px-5 py-9 md:px-10 md:py-12">
          <h2 class="text-balance text-xl font-extrabold md:text-2xl">{{ s.title }}</h2>
          <p v-for="(p, k) in s.text.split(/\n{2,}/)" :key="k" class="mt-4 max-w-3xl leading-9 whitespace-pre-line text-ink-muted">{{ p }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
