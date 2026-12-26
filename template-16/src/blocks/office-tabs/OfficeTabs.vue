<script setup lang="ts">
import { SmartLink, toLatinDigits } from '@templates/core'
import { computed, nextTick, ref, useId } from 'vue'
import GlobeRoute from '@/components/art/GlobeRoute.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import { groupBy } from '@/composables/groupBy'
import type { OfficeTabsProps } from '.'

const props = defineProps<OfficeTabsProps>()
const uid = useId()
const tab = ref(0)
const tabs = ref<HTMLButtonElement[]>([])
const groups = computed(() => groupBy(props.items))
const current = computed(() => groups.value[Math.min(tab.value, groups.value.length - 1)])
function move(step: number) {
  tab.value = (tab.value + step + groups.value.length) % groups.value.length
  nextTick(() => tabs.value[tab.value]?.focus())
}
</script>

<template>
  <section class="inner">
    <SectionTitle v-if="title" :title="title" />
    <div class="relative mt-6 overflow-hidden rounded-panel border border-line-soft p-5 md:p-10">
      <div class="absolute -end-10 top-1/2 w-[44rem] -translate-y-1/2 text-ink opacity-[0.13]"><GlobeRoute /></div>
      <div v-if="groups.length > 1" class="relative inline-flex rounded-btn border border-line bg-surface p-1" role="tablist" :aria-label="title"><button v-for="(g, i) in groups" :id="`${uid}-t${i}`" :key="g.title" :ref="(el) => { if (el) tabs[i] = el as HTMLButtonElement }" type="button" role="tab" :aria-selected="tab === i" :aria-controls="`${uid}-p`" :tabindex="tab === i ? 0 : -1" class="h-11 rounded-[calc(var(--radius-btn)-3px)] px-5 text-sm transition-colors" :class="tab === i ? 'bg-accent font-bold text-on-accent' : 'hover:bg-mist'" @click="tab = i" @keydown.left.prevent="move(1)" @keydown.right.prevent="move(-1)">{{ g.title }}</button></div>
      <ul :id="`${uid}-p`" class="relative mt-4 divide-y divide-line-soft" role="tabpanel" :aria-labelledby="`${uid}-t${tab}`">
        <li v-for="o in current?.items" :key="o.city" class="grid items-center gap-x-6 gap-y-1.5 py-5 md:grid-cols-[9rem_1fr_auto_auto]"><h3 class="flex items-center gap-2 text-lg font-extrabold"><AppIcon name="pin" :size="19" class="text-gold-ink" />{{ o.city }}</h3><p class="leading-7 text-ink-muted">{{ o.address }}</p><a :href="`tel:${toLatinDigits(o.phone).replace(/[^\d+]/g, '')}`" class="inline-flex min-h-11 items-center font-bold hover:text-gold-ink" dir="ltr">{{ o.phone }}</a><SmartLink v-if="o.map" :to="o.map" class="inline-flex h-11 items-center gap-2 justify-self-start rounded-btn border border-line bg-surface px-4 text-sm font-bold transition-colors hover:border-primary" :aria-label="`${o.city} ${mapLabel}`">{{ mapLabel }}<AppIcon name="arrow-left" :size="17" /></SmartLink></li>
      </ul>
    </div>
  </section>
</template>
