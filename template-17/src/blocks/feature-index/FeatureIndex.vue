<script setup lang="ts">
import { toFaDigits } from '@templates/core'
import { computed, onBeforeUnmount, onMounted, ref, useId } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionHead from '@/components/ui/SectionHead.vue'
import { vReveal } from '@/directives/reveal'
import type { FeatureIndexProps } from '.'

const props = defineProps<FeatureIndexProps>()
const uid = useId()
const two = (n: number) => toFaDigits(String(n).padStart(2, '0'))
/** numbering runs through all groups, so each group needs the count of those before it */
const numbered = computed(() => {
  let from = 0
  return props.groups.map((g) => {
    const start = from
    from += g.items.length
    return { ...g, start }
  })
})

const active = ref(0)
const body = ref<HTMLElement | null>(null)
let frame = 0
function spy() {
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(() => {
    const line = window.innerHeight * 0.38
    const tops = [...(body.value?.children ?? [])].map((el) => el.getBoundingClientRect().top)
    active.value = Math.max(0, tops.filter((top) => top <= line).length - 1)
  })
}
function go(i: number) {
  const target = body.value?.children[i] as HTMLElement | undefined
  target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  target?.focus({ preventScroll: true })
}
onMounted(() => { spy(); window.addEventListener('scroll', spy, { passive: true }) })
onBeforeUnmount(() => { window.removeEventListener('scroll', spy); cancelAnimationFrame(frame) })
</script>

<template>
  <section class="wrap">
    <SectionHead :kicker="kicker" icon="list" :title="title" :text="text" />
    <div class="mt-12 grid gap-x-12 gap-y-8 lg:grid-cols-[16.875rem_1fr]">
      <nav v-reveal class="self-start lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]" :aria-label="navTitle">
        <p class="mb-2 text-[0.8rem] font-bold text-ink-muted max-lg:hidden">{{ navTitle }}</p>
        <ul class="flex flex-wrap gap-2 lg:block lg:overflow-hidden lg:rounded-card lg:border lg:border-line lg:bg-surface">
          <li v-for="(g, i) in numbered" :key="g.title" class="lg:border-t lg:border-line lg:first:border-t-0">
            <button type="button" class="flex min-h-11 w-full items-center gap-2 text-start text-[0.9rem] font-bold transition-colors duration-200 max-lg:rounded-full max-lg:border max-lg:px-4 lg:min-h-13 lg:gap-3 lg:px-4 lg:-outline-offset-4" :class="i === active ? 'text-accent max-lg:border-accent lg:bg-band lg:shadow-[inset_-3px_0_0_var(--theme-accent)]' : 'text-ink-muted hover:text-ink max-lg:border-line'" :aria-current="i === active || undefined" @click="go(i)"><AppIcon :name="g.icon" :size="17" /><span class="flex-1">{{ g.title }}</span><span class="text-[0.78rem] font-black">{{ toFaDigits(g.items.length) }}</span></button>
          </li>
        </ul>
      </nav>
      <div ref="body" class="space-y-14">
        <section v-for="(g, i) in numbered" :key="g.title" tabindex="-1" class="scroll-mt-6 outline-none" :aria-labelledby="`${uid}-${i}`">
          <header v-reveal class="mb-4 flex items-center gap-3"><span class="grid size-11.5 place-items-center rounded-btn bg-primary text-on-primary"><AppIcon :name="g.icon" :size="22" /></span><h3 :id="`${uid}-${i}`" class="text-xl font-extrabold md:text-[1.45rem]">{{ g.title }}</h3><span class="ms-auto rounded-full border border-line px-3.5 text-[0.8rem] leading-7 font-bold text-ink-muted">{{ toFaDigits(g.items.length) }} امکان</span></header>
          <ol v-reveal class="grid border-t border-line md:grid-cols-2 md:gap-x-10"><li v-for="(f, n) in g.items" :key="f.text" class="row flex min-h-14.5 items-center gap-3.5 border-b border-line py-2.5"><span class="w-7 shrink-0 text-[0.82rem] font-black text-accent" aria-hidden="true">{{ two(g.start + n + 1) }}</span><span class="text-[0.98rem]">{{ f.text }}</span></li></ol>
        </section>
      </div>
    </div>
  </section>
</template>

<style scoped>
.row { transition: padding-inline-start 0.25s, color 0.25s; }
@media (hover: hover) { .row:hover { padding-inline-start: 0.5rem; color: var(--theme-accent); } }
</style>
