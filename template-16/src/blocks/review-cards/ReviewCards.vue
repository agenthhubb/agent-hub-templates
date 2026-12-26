<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import StarRow from '@/components/ui/StarRow.vue'
import type { ReviewCardsProps } from '.'

const props = defineProps<ReviewCardsProps>()
const row = ref<HTMLElement | null>(null)
const start = ref(true)
const end = ref(false)
const pages = computed(() => props.items.length > 1)
function measure() {
  const el = row.value
  if (!el) return
  const at = Math.abs(el.scrollLeft)
  start.value = at < 8
  end.value = at > el.scrollWidth - el.clientWidth - 8
}
function move(step: number) {
  const card = row.value?.firstElementChild as HTMLElement | null
  if (card) row.value!.scrollBy({ left: -step * (card.offsetWidth + 20), behavior: 'smooth' })
}
let observer: ResizeObserver | undefined
onMounted(() => { observer = new ResizeObserver(measure); observer.observe(row.value!) })
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section class="inner">
    <div class="flex items-center justify-between gap-4"><SectionTitle :title="title" class="md:ps-24 md:flex-1" /><div v-if="pages" class="flex gap-2"><button v-for="d in [-1, 1]" :key="d" type="button" class="grid size-11 place-items-center rounded-btn border border-line transition enabled:hover:border-primary disabled:opacity-35" :disabled="d < 0 ? start : end" :aria-label="d < 0 ? 'نظر قبلی' : 'نظر بعدی'" @click="move(d)"><AppIcon :name="d < 0 ? 'chevron-right' : 'chevron-left'" /></button></div></div>
    <ul ref="row" class="scrollbar-none -mx-4 mt-3 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-4 px-4 pt-4 pb-8" tabindex="0" :aria-label="title" @scroll.passive="measure">
      <li v-for="r in items" :key="r.name + r.service" class="flex w-[84%] shrink-0 snap-start flex-col rounded-card bg-surface p-6 shadow-card ring-1 ring-line-soft sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]">
        <StarRow :value="r.stars" /><p class="mt-4 flex-1 text-sm leading-8">{{ r.text }}</p>
        <div class="mt-5 flex items-center gap-3 border-t border-line-soft pt-4"><img v-if="r.avatar" :src="r.avatar" alt="" class="size-12 rounded-full object-cover" /><span v-else class="grid size-12 place-items-center rounded-full bg-highlight text-lg font-extrabold text-gold-ink" aria-hidden="true">{{ r.name.trim().charAt(0) }}</span><div><p class="font-bold">{{ r.name }}</p><p class="text-xs text-ink-muted">{{ r.service }}</p></div></div>
      </li>
    </ul>
  </section>
</template>
