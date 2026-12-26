<script setup lang="ts">
import { inject } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { DemoSection } from '@/content/demos'
import { DEMO_LIVE } from './context'
import DemoPhoto from './DemoPhoto.vue'

defineProps<{ sections: DemoSection[] }>()
const live = inject(DEMO_LIVE, false)
</script>

<template>
  <section v-for="(s, i) in sections" :key="i" data-sec class="pt-16" :class="live && 'scroll-mt-4'">
    <div v-if="s.type === 'stats'" class="in grid grid-cols-2 rounded-(--d-r) bg-(--d-ink) text-(--d-bg) @3xl:grid-cols-4"><div v-for="[v, l] in s.items" :key="l" class="px-4 py-8 text-center"><b class="block text-3xl font-black @3xl:text-4xl">{{ v }}</b><span class="text-sm opacity-75">{{ l }}</span></div></div>

    <div v-else-if="s.type === 'band'" class="in flex flex-wrap items-center justify-between gap-6 rounded-(--d-r) bg-(--d-main) px-9 py-10 text-(--d-on)"><b class="text-2xl font-black @3xl:text-3xl">{{ s.title }}</b><span class="rounded-(--d-btn) bg-(--d-on) px-6 py-3 font-bold text-(--d-main)">{{ s.cta }}</span></div>

    <figure v-else-if="s.type === 'quote'" class="in max-w-200 py-6 text-center"><blockquote class="text-balance text-2xl leading-[1.9] font-black @3xl:text-4xl">«{{ s.text }}»</blockquote><figcaption class="mt-4 opacity-65">{{ s.by }}</figcaption></figure>

    <div v-else-if="s.type === 'about'" class="in grid items-center gap-10 @3xl:grid-cols-2">
      <DemoPhoto :name="s.photo" :w="560" :h="420" class="rounded-(--d-r)" :class="s.flip && '@3xl:order-2'" />
      <div><h3 class="text-3xl leading-[1.6] font-black">{{ s.title }}</h3><p class="mt-4 text-lg leading-9 opacity-75">{{ s.text }}</p><p class="mt-6 flex flex-wrap gap-2 text-sm font-bold"><span v-for="p in s.points" :key="p" class="rounded-(--d-btn) border border-(--d-ink)/20 px-4 py-2">{{ p }}</span></p></div>
    </div>

    <div v-else class="in">
      <h3 class="mb-7 flex items-center gap-4 text-3xl font-black">{{ s.title }}<i class="h-px flex-1 bg-(--d-ink)/15" /></h3>
      <div v-if="s.type === 'services'" class="grid gap-5 @3xl:grid-cols-3"><div v-for="[icon, t, d] in s.items" :key="t" class="rounded-(--d-r) bg-(--d-card) p-7"><i class="grid size-13 place-items-center rounded-(--d-btn) bg-(--d-main) text-(--d-on)"><AppIcon :name="icon" :size="24" /></i><b class="mt-5 block text-xl font-black">{{ t }}</b><p class="mt-1 opacity-70">{{ d }}</p></div></div>
      <div v-else-if="s.type === 'gallery'" class="grid grid-cols-2 gap-4 @3xl:grid-cols-3"><DemoPhoto v-for="(p, n) in s.photos" :key="n" :name="p" :w="370" :h="280" class="rounded-(--d-r)" :class="s.photos.length === 3 && n === 0 && '@max-3xl:col-span-2'" /></div>
      <div v-else-if="s.type === 'products'" class="grid grid-cols-2 gap-5 @3xl:grid-cols-4"><div v-for="([p, name, price], n) in s.items" :key="n" class="rounded-(--d-r) bg-(--d-card) p-3"><DemoPhoto :name="p" :w="260" :h="250" class="rounded-[calc(var(--d-r)*.7)]" /><b class="mt-3 block px-2">{{ name }}</b><p class="flex items-center justify-between gap-1 px-2 pb-2 text-sm @max-3xl:px-1 @max-3xl:text-xs"><span class="whitespace-nowrap opacity-75">{{ price }} تومان</span><i class="grid size-9 shrink-0 place-items-center rounded-(--d-btn) bg-(--d-main) text-(--d-on) @max-3xl:size-8"><AppIcon name="plus" :size="17" /></i></p></div></div>
      <ol v-else-if="s.type === 'steps'" class="grid gap-px overflow-hidden rounded-(--d-r) bg-(--d-ink)/12 @3xl:grid-flow-col @3xl:auto-cols-fr"><li v-for="([t, d], n) in s.items" :key="t" class="bg-(--d-bg) p-6"><b class="text-4xl font-black text-(--d-main)">{{ (n + 1).toLocaleString('fa-IR') }}</b><b class="mt-3 block text-lg font-black">{{ t }}</b><span class="opacity-70">{{ d }}</span></li></ol>
      <ol v-else-if="s.type === 'timeline'"><li v-for="[y, t, d] in s.items" :key="t" class="grid gap-1 border-b border-(--d-ink)/12 py-5 @3xl:grid-cols-[14rem_1fr_auto]"><span class="text-(--d-main)">{{ y }}</span><b class="text-lg">{{ t }}</b><span class="opacity-65">{{ d }}</span></li></ol>
      <div v-else-if="s.type === 'articles'" class="grid gap-6 @3xl:grid-cols-3"><div v-for="[p, t, m] in s.items" :key="t"><DemoPhoto :name="p" :w="370" :h="250" class="rounded-(--d-r)" /><p class="mt-3 text-sm text-(--d-main)">{{ m }}</p><b class="text-xl font-black">{{ t }}</b></div></div>
    </div>
  </section>
</template>
