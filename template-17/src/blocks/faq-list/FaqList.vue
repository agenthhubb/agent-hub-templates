<script setup lang="ts">
import { RichText } from '@templates/core'
import { ref, useId } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionHead from '@/components/ui/SectionHead.vue'
import { vReveal } from '@/directives/reveal'
import type { FaqListProps } from '.'

const props = defineProps<FaqListProps>()
const uid = useId()
const open = ref(props.openFirst ? 0 : -1)
</script>

<template>
  <section class="wrap">
    <SectionHead :kicker="kicker" icon="question" :title="title" :text="text" />
    <div class="mt-10 grid gap-3">
      <div v-for="(q, i) in items" :key="q.question" v-reveal class="rounded-card border bg-surface transition-[border-color,opacity,transform] duration-300" :class="open === i ? 'border-accent' : 'border-line hover:border-ink/25'">
        <h3><button type="button" class="flex w-full items-center gap-4 rounded-card px-5 py-4 text-start font-bold md:text-[1.05rem]" :aria-expanded="open === i" :aria-controls="`${uid}-${i}`" @click="open = open === i ? -1 : i"><span class="flex-1">{{ q.question }}</span><AppIcon name="chevron-down" :size="20" class="text-accent transition-transform duration-300" :class="open === i && 'rotate-180'" /></button></h3>
        <div :id="`${uid}-${i}`" class="fold" :data-open="open === i" :inert="open !== i"><div><p class="answer max-w-190 px-5 pb-5 text-ink-muted"><RichText :text="q.answer" /></p></div></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.answer :deep(.rich-strong) { font-weight: 700; color: var(--theme-ink); }
</style>
