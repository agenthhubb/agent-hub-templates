<script setup lang="ts">
import { toFaDigits } from '@templates/core'
import { computed, ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionHead from '@/components/ui/SectionHead.vue'
import { vReveal } from '@/directives/reveal'
import { embedUrl } from './embed'
import ScenePlayer from './ScenePlayer.vue'
import type { VideoPlaylistProps } from '.'

const props = defineProps<VideoPlaylistProps>()
const index = ref(0)
const run = ref(0)
const two = (n: number) => toFaDigits(String(n).padStart(2, '0'))
const item = computed(() => props.items[index.value] ?? props.items[0])
const embed = computed(() => embedUrl(item.value?.video ?? ''))
const list = ref<HTMLElement | null>(null)
function pick(i: number) {
  index.value = (i + props.items.length) % props.items.length
  run.value++
  // keep the chosen row in view inside the list only; the page itself must not jump
  const row = list.value?.children[index.value] as HTMLElement | undefined
  if (row && list.value) list.value.scrollTo({ top: row.offsetTop - list.value.clientHeight / 2 + row.clientHeight / 2, behavior: 'smooth' })
}
</script>

<template>
  <section class="wrap">
    <SectionHead :kicker="kicker" icon="video" :title="title" :text="text" />
    <div v-if="item" v-reveal class="mt-10 grid gap-5 lg:grid-cols-[8fr_5fr]">
      <div class="flex flex-col overflow-hidden rounded-card border border-line bg-surface">
        <div class="aspect-video bg-black">
          <iframe v-if="embed" :key="embed" :src="embed" :title="item.title" class="size-full" allow="fullscreen; picture-in-picture" allowfullscreen loading="lazy" />
          <video v-else-if="item.video" :key="item.video" :src="item.video" class="size-full" controls playsinline preload="metadata" :autoplay="run > 0" />
          <ScenePlayer v-else :scene="item.scene" :run="run" :title="item.title" @next="pick(index + 1)" />
        </div>
        <div class="flex flex-1 items-center gap-4 px-5 py-4 max-md:flex-col max-md:gap-2 max-md:text-center"><h3 class="font-extrabold md:order-first" aria-live="polite">{{ item.title }}</h3><span class="rounded-full border border-line px-3.5 text-[0.85rem] leading-8 font-black text-accent max-md:order-first md:ms-auto">{{ two(index + 1) }} / {{ two(items.length) }}</span></div>
      </div>
      <div class="relative flex min-h-0 flex-col overflow-hidden rounded-card border border-line bg-surface max-lg:h-100">
        <p class="flex items-center gap-2 border-b border-line px-4 py-3 text-[0.85rem] text-ink-muted"><AppIcon name="film" :size="15" class="text-accent" />{{ listTitle }}، {{ toFaDigits(items.length) }} ویدئو</p>
        <div class="relative min-h-0 flex-1 basis-0"><ol ref="list" class="rows absolute inset-0 overflow-y-auto overscroll-contain">
          <li v-for="(v, i) in items" :key="v.title"><button type="button" class="flex min-h-16.5 w-full items-center gap-3 border-b border-line px-4 text-start text-[0.92rem] font-bold transition-colors duration-200 -outline-offset-4" :class="i === index ? 'bg-band text-accent shadow-[inset_-3px_0_0_var(--theme-accent)]' : 'hover:bg-band'" :aria-current="i === index || undefined" @click="pick(i)"><span class="min-w-6 text-[0.82rem]" :class="i !== index && 'text-ink-muted'">{{ two(i + 1) }}</span><span class="flex-1">{{ v.title }}</span><AppIcon name="play-circle" :size="20" :class="i !== index && 'text-ink-muted'" /></button></li>
        </ol></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.rows { scrollbar-width: thin; scrollbar-color: var(--t17-line) transparent; }
</style>
