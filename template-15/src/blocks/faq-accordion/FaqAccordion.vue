<script setup lang="ts">
import { RichText } from '@templates/core'
import { computed, ref, useId } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionBadge from '@/components/ui/SectionBadge.vue'
import { groupBy } from '@/composables/groupBy'
import type { FaqAccordionProps } from '.'

const props = defineProps<FaqAccordionProps>()
const uid = useId()
const groups = computed(() => groupBy(props.items))
const open = ref('0-0')
</script>

<template>
  <section class="border-b border-line">
    <div class="rail">
      <div class="flex flex-col items-center gap-6 border-b border-line px-4 py-10 text-center md:py-16"><SectionBadge :label="badge" icon="help" /><component :is="pageTitle ? 'h1' : 'h2'" class="text-balance max-w-3xl text-[1.75rem] leading-[1.45] font-extrabold md:text-[2.25rem]"><RichText :text="title" /></component></div>
      <div v-for="(g, gi) in groups" :key="g.title" class="border-b border-line last:border-0 lg:grid lg:grid-cols-[20rem_1fr]">
        <h3 class="px-5 pt-8 text-lg font-extrabold text-primary lg:border-e lg:border-line lg:p-8">{{ g.title }}</h3>
        <div class="divide-y divide-line">
          <div v-for="(q, i) in g.items" :key="q.question">
            <h4><button :id="`${uid}-q-${gi}-${i}`" type="button" class="flex w-full items-center justify-between gap-4 px-5 py-5 text-start text-[16px] font-bold transition-colors hover:bg-mist md:px-8" :aria-expanded="open === `${gi}-${i}`" :aria-controls="`${uid}-a-${gi}-${i}`" @click="open = open === `${gi}-${i}` ? '' : `${gi}-${i}`">{{ q.question }}<AppIcon name="plus" :size="20" class="text-primary transition-transform duration-300" :class="open === `${gi}-${i}` && 'rotate-45'" /></button></h4>
            <div :id="`${uid}-a-${gi}-${i}`" role="region" :aria-labelledby="`${uid}-q-${gi}-${i}`" class="grid transition-[grid-template-rows] duration-300" :class="open === `${gi}-${i}` ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"><div class="overflow-hidden" :inert="open !== `${gi}-${i}`"><p class="max-w-2xl px-5 pb-6 leading-8 text-ink-muted md:px-8">{{ q.answer }}</p></div></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
