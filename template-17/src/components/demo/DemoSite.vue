<script setup lang="ts">
import { computed, provide, ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { DemoSpec } from '@/content/demos'
import DemoHero from './DemoHero.vue'
import DemoSections from './DemoSections.vue'
import { DEMO_LIVE } from './context'

/**
 * A complete little site from a DemoSpec. It answers to the width of its own box (container queries),
 * so the same markup serves the gallery card, the full-size preview and the preview's phone frame.
 * `live`: menu entries scroll and photos load at full size.
 */
const props = withDefaults(defineProps<{ spec: DemoSpec; live?: boolean }>(), { live: false })
const root = ref<HTMLElement | null>(null)
provide(DEMO_LIVE, props.live)
const vars = computed(() => {
  const { bg, ink, card, main, on, round } = props.spec.look
  return { '--d-bg': bg, '--d-ink': ink, '--d-card': card, '--d-main': main, '--d-on': on, '--d-r': `${round}px`, '--d-btn': `${Math.min(round, 14)}px` }
})
function go(i: number) {
  if (!props.live) return
  const list = root.value?.querySelectorAll('[data-sec]')
  list?.[Math.min(i, list.length - 1)]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <div ref="root" class="demo @container w-full overflow-clip text-start" :style="vars">
    <div :class="spec.nav === 'side' && 'flex flex-col @3xl:grid @3xl:grid-cols-[6rem_1fr]'">
      <div :class="spec.nav === 'side' && '@3xl:order-1'">
        <header v-if="spec.nav !== 'side'" class="relative z-2" :class="spec.nav === 'pill' ? 'in pt-5' : ''">
          <div class="flex h-19 items-center justify-between gap-6" :class="[spec.nav === 'pill' ? 'rounded-(--d-r) bg-(--d-card) px-6' : 'in', spec.nav === 'center' && '@3xl:grid @3xl:grid-cols-[1fr_auto_1fr]']">
            <b class="text-xl font-black" :class="spec.nav === 'center' && '@3xl:order-2 @3xl:text-2xl'">{{ spec.brand }}</b>
            <nav class="flex gap-7 text-[0.95rem] font-medium opacity-75 @max-3xl:hidden" :class="spec.nav === 'center' && 'order-1'"><component :is="live ? 'button' : 'span'" v-for="(m, i) in spec.menu" :key="m" class="hover:opacity-70" @click="go(i)">{{ m }}</component></nav>
            <span class="flex items-center gap-2" :class="spec.nav === 'center' && '@3xl:order-3 @3xl:justify-self-end'"><i class="grid size-10 place-items-center rounded-(--d-btn) border border-(--d-ink)/15"><AppIcon :name="spec.kind === 'فروشگاهی' ? 'bag' : 'phone'" :size="18" /></i><i class="grid size-10 place-items-center rounded-(--d-btn) bg-(--d-main) text-(--d-on) @3xl:hidden"><AppIcon name="menu" :size="18" /></i></span>
          </div>
        </header>
        <DemoHero :spec="spec" @go="go(0)" />
        <DemoSections :sections="spec.sections" />
        <footer class="mt-16 border-t border-(--d-ink)/12"><div class="in flex flex-wrap items-center justify-between gap-4 py-8 text-sm"><b class="text-lg font-black">{{ spec.brand }}</b><span class="flex flex-wrap gap-5 opacity-65"><span v-for="m in spec.menu" :key="m">{{ m }}</span></span><span class="opacity-65">۰۲۱-۰۰۰۰ ۰۰۰۰</span></div></footer>
      </div>
      <aside v-if="spec.nav === 'side'" class="bg-(--d-card) @max-3xl:order-first @max-3xl:flex @max-3xl:h-17 @max-3xl:items-center @max-3xl:justify-between @max-3xl:px-5">
        <div class="contents @3xl:sticky @3xl:top-0 @3xl:flex @3xl:h-[46rem] @3xl:flex-col @3xl:items-center @3xl:justify-between @3xl:py-8">
          <b class="text-xl font-black">{{ spec.brand }}</b>
          <nav class="flex flex-col items-center gap-7 text-sm opacity-75 @max-3xl:hidden"><component :is="live ? 'button' : 'span'" v-for="(m, i) in spec.menu" :key="m" class="hover:opacity-70" @click="go(i)">{{ m }}</component></nav>
          <AppIcon name="camera" :size="22" />
        </div>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.demo { background: var(--d-bg); color: var(--d-ink); line-height: 1.8; }
.demo :deep(.in) { width: min(72rem, 100% - 2.5rem); margin-inline: auto; }
</style>
