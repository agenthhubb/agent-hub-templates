<script setup lang="ts">
import { ref, useId } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import type { FaqAccordionProps } from '.'

defineProps<FaqAccordionProps>()
const uid = useId()
const open = ref(0)
</script>

<template>
  <section class="inner">
    <SectionTitle v-if="title" :title="title" />
    <div class="mx-auto mt-6 max-w-4xl border-t border-line-soft">
      <div v-for="(q, i) in items" :key="q.question" class="border-b border-line-soft">
        <h3><button :id="`${uid}-q${i}`" type="button" class="flex min-h-16 w-full items-center justify-between gap-4 px-2 py-4 text-start text-[1.0625rem] font-bold transition-colors hover:text-gold-ink" :aria-expanded="open === i" :aria-controls="`${uid}-a${i}`" @click="open = open === i ? -1 : i">{{ q.question }}<AppIcon name="plus" :size="22" class="text-gold-ink transition-transform duration-300" :class="open === i && 'rotate-45'" /></button></h3>
        <div :id="`${uid}-a${i}`" class="fold" :data-open="open === i" role="region" :aria-labelledby="`${uid}-q${i}`"><div :inert="open !== i"><p class="max-w-3xl px-2 pb-6 leading-8 text-ink-muted">{{ q.answer }}</p></div></div>
      </div>
    </div>
  </section>
</template>
