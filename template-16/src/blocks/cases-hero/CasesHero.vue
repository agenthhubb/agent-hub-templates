<script setup lang="ts">
import { parseEmphasis } from '@templates/core'
import { computed } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import PhotoBox from '@/components/ui/PhotoBox.vue'
import type { CasesHeroProps } from '.'

const props = defineProps<CasesHeroProps>()
const parts = computed(() => parseEmphasis(props.title))
</script>

<template>
  <section class="inner grid items-center gap-x-14 gap-y-9 lg:grid-cols-[1fr_31rem]">
    <div>
      <h1 class="text-[1.75rem] leading-[1.9] font-black md:text-[2.25rem]"><template v-for="(p, i) in parts" :key="i"><mark v-if="p.strong" class="rounded-btn bg-primary px-3 py-0.5 whitespace-nowrap text-on-primary">{{ p.text }}</mark><template v-else>{{ p.text }}</template></template></h1>
      <p class="mt-4 leading-9 text-ink-muted">{{ text }}</p>
      <dl class="mt-7 flex flex-wrap gap-x-8 gap-y-5"><div v-for="s in stats" :key="s.label" class="flex items-center gap-3"><span class="grid size-12 place-items-center rounded-full border border-gold-line bg-highlight text-gold-ink"><AppIcon :name="s.icon" :size="22" /></span><div class="flex flex-col-reverse"><dt class="text-xs text-ink-muted">{{ s.label }}</dt><dd class="text-xl font-black">{{ s.value }}</dd></div></div></dl>
    </div>
    <div class="grid h-72 grid-cols-2 grid-rows-2 gap-3 md:h-96"><PhotoBox v-for="(m, i) in images" :key="i" :src="m.image" eager class="rounded-box" :class="i === 0 && 'row-span-2'" /></div>
  </section>
</template>
