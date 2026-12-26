<script setup lang="ts">
import { toFaDigits } from '@templates/core'
import { computed, ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionHead from '@/components/ui/SectionHead.vue'
import { vReveal } from '@/directives/reveal'
import DemoCard from './DemoCard.vue'
import type { DemoGalleryProps } from '.'

const props = defineProps<DemoGalleryProps>()
const kind = ref('')
const two = (n: number) => toFaDigits(String(n).padStart(2, '0'))
const tabs = computed(() => [
  { value: '', label: props.allLabel, icon: 'grid', count: props.items.length },
  ...props.kinds.map((k) => ({ value: k.label, label: k.label, icon: k.icon, count: props.items.filter((d) => d.kind === k.label).length })),
])
// newest first: the numbers run down from the total and stay with their site when the list is filtered
const cards = computed(() => props.items.map((item, i) => ({ item, number: two(props.items.length - i) })).filter(({ item }) => !kind.value || item.kind === kind.value))
</script>

<template>
  <section class="wrap">
    <SectionHead :kicker="kicker" icon="grid" :title="title" :text="text" />
    <div v-reveal class="tabs mt-12 grid grid-cols-2 overflow-hidden rounded-box border border-line bg-band" :style="{ '--n': tabs.length }" role="group" aria-label="دستهٔ سایت‌ها">
      <button v-for="t in tabs" :key="t.value" type="button" class="flex min-h-15.5 items-center justify-center gap-2 px-2 text-[0.95rem] font-bold transition-colors duration-250 -outline-offset-4" :class="kind === t.value ? 'bg-primary text-on-primary focus-visible:outline-on-primary' : 'text-ink-muted hover:text-ink'" :aria-pressed="kind === t.value" @click="kind = t.value">
        <AppIcon :name="t.icon" :size="19" />{{ t.label }}<span class="rounded-full border px-2.5 text-[0.72rem] leading-[1.35rem] font-black" :class="kind === t.value ? 'border-on-primary/40' : 'border-line'">{{ two(t.count) }}</span>
      </button>
    </div>
    <TransitionGroup v-reveal name="demos" tag="ul" class="relative mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
      <li v-for="{ item, number } in cards" :key="number"><DemoCard :item="item" :number="number" /></li>
    </TransitionGroup>
  </section>
</template>

<style scoped>
.tabs > * { box-shadow: 0 0 0 0.5px var(--t17-line); }
@media (width >= 48rem) { .tabs { grid-template-columns: repeat(var(--n), 1fr); } }
.demos-enter-active { transition: opacity 0.35s, transform 0.35s; }
.demos-leave-active { display: none; }
.demos-move { transition: transform 0.45s cubic-bezier(0.2, 0.7, 0.2, 1); }
.demos-enter-from { opacity: 0; transform: scale(0.94); }
</style>
