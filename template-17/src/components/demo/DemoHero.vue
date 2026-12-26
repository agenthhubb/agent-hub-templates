<script setup lang="ts">
import { computed, inject } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { DemoSpec } from '@/content/demos'
import { DEMO_LIVE } from './context'
import DemoPhoto from './DemoPhoto.vue'

const props = defineProps<{ spec: DemoSpec }>()
defineEmits<{ go: [] }>()
const live = inject(DEMO_LIVE, false)
const h = computed(() => props.spec.hero)
const tag = live ? 'button' : 'span'
const btn = 'inline-flex min-h-13 items-center gap-2 rounded-(--d-btn) bg-(--d-main) px-6 font-bold text-(--d-on)'
</script>

<template>
  <!-- construction: two tall photos tied with ribbons -->
  <div v-if="h.layout === 'ribbon'" class="in grid items-center gap-12 py-14 @3xl:grid-cols-2">
    <div><p class="font-bold opacity-60">{{ h.over }}</p><p class="text-balance mt-3 text-4xl leading-[1.45] font-black @3xl:text-6xl">{{ h.title }}</p><p class="text-pretty mt-5 max-w-110 text-lg opacity-75">{{ h.text }}</p><div class="mt-8 flex gap-3"><component :is="tag" :class="btn" @click="$emit('go')">{{ h.cta }}</component><span class="inline-flex min-h-13 items-center bg-(--d-ink) px-6 font-bold text-(--d-bg)">پروژه‌ها</span></div></div>
    <div class="relative grid grid-cols-2 gap-5 px-4"><DemoPhoto :name="h.photos[0]!" :w="270" :h="520" /><DemoPhoto :name="h.photos[1]!" :w="270" :h="520" class="mt-10" /><i class="absolute -inset-x-3 top-[24%] h-13 -rotate-12 bg-(--d-main)" /><i class="absolute -inset-x-3 top-[64%] h-13 rotate-9 bg-(--d-main)" /></div>
  </div>

  <!-- architecture: one framed photo, the name set across its lower edge -->
  <div v-else-if="h.layout === 'frame'" class="in pt-6 pb-10">
    <DemoPhoto :name="h.photos[0]!" :w="1150" :h="560" class="@max-3xl:!aspect-[4/5]" />
    <div class="grid items-end gap-6 @3xl:grid-cols-[auto_1fr_auto]"><p class="text-balance -mt-18 text-[7rem] leading-[1.25] font-black text-(--d-main) mix-blend-multiply @3xl:-mt-32 @3xl:text-[13rem]">{{ h.title }}</p><p class="max-w-70 pb-8 text-lg">{{ h.text }}</p><component :is="tag" class="mb-8 flex items-center gap-3 border-b-2 border-current pb-1 font-bold" @click="$emit('go')">{{ h.over }}<AppIcon name="arrow-left" :size="18" /></component></div>
  </div>

  <!-- interiors, cooking: an arch and a small round photo -->
  <div v-else-if="h.layout === 'arch'" class="in grid items-center gap-12 py-12 @3xl:grid-cols-[1.1fr_1fr]">
    <div class="@3xl:order-2"><p class="font-bold text-(--d-main)">{{ h.over }}</p><p class="text-balance mt-3 text-4xl leading-[1.5] font-black @3xl:text-[3.6rem]">{{ h.title }}</p><p class="text-pretty mt-5 max-w-105 text-lg opacity-75">{{ h.text }}</p><component :is="tag" class="mt-8" :class="btn" @click="$emit('go')">{{ h.cta }}</component></div>
    <div class="relative mx-auto w-full max-w-125 pb-8"><DemoPhoto :name="h.photos[0]!" :w="500" :h="580" class="rounded-t-full rounded-b-(--d-r)" /><DemoPhoto :name="h.photos[1]!" :w="220" :h="220" class="absolute -start-4 bottom-0 w-[42%] rounded-full border-10 border-(--d-bg)" /></div>
  </div>

  <!-- clinic: photo with an appointment card -->
  <div v-else-if="h.layout === 'booking'" class="in relative py-8">
    <DemoPhoto :name="h.photos[0]!" :w="1150" :h="600" class="rounded-(--d-r) @max-3xl:!aspect-[4/3]" />
    <div class="relative mx-4 -mt-24 rounded-(--d-r) bg-(--d-card) p-7 shadow-[0_30px_70px_-30px_rgb(0_0_0/.35)] @3xl:absolute @3xl:start-14 @3xl:bottom-18 @3xl:m-0 @3xl:w-120 @3xl:p-9">
      <p class="flex items-center gap-2 text-sm font-bold text-(--d-main)"><i class="size-2 rounded-full bg-current" />{{ h.over }}</p><p class="text-balance mt-2 text-3xl leading-[1.5] font-black @3xl:text-4xl">{{ h.title }}</p><p class="mt-3 opacity-75">{{ h.text }}</p>
      <div class="mt-5 grid grid-cols-4 gap-2 text-center text-sm"><span v-for="(d, i) in ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه']" :key="d" class="rounded-(--d-btn) border py-2.5" :class="i === 1 ? 'border-(--d-main) bg-(--d-main) font-bold text-(--d-on)' : 'border-(--d-ink)/15'">{{ d }}</span></div>
      <component :is="tag" class="mt-4 w-full justify-center" :class="btn" @click="$emit('go')">{{ h.cta }}</component>
    </div>
  </div>

  <!-- law, coffee, travel: text over a full photo -->
  <div v-else-if="h.layout === 'cover'" class="relative isolate grid min-h-150 place-items-center overflow-hidden px-5 py-20 text-center text-white" :class="spec.nav === 'pill' ? '-mt-24 pt-40' : ''">
    <DemoPhoto :name="h.photos[0]!" :w="1440" :h="760" class="absolute inset-0 -z-1 !aspect-auto" /><i class="absolute inset-0 -z-1 bg-black/55" />
    <div><p class="font-bold text-(--d-main) brightness-125">{{ h.over }}</p><p class="text-balance mx-auto mt-3 max-w-200 text-4xl leading-[1.5] font-black @3xl:text-6xl">{{ h.title }}</p><p class="mx-auto text-pretty mt-5 max-w-130 text-lg opacity-90">{{ h.text }}</p><component :is="tag" class="mt-8" :class="btn" @click="$emit('go')">{{ h.cta }}</component></div>
  </div>

  <!-- developer: an editor window -->
  <div v-else-if="h.layout === 'terminal'" class="in grid items-center gap-12 py-18 @3xl:grid-cols-2">
    <div><p class="inline-block rounded-full border border-(--d-main)/40 px-4 py-1 text-sm text-(--d-main)">{{ h.over }}</p><p class="text-balance mt-5 text-4xl leading-[1.5] font-black @3xl:text-[3.4rem]">{{ h.title }}</p><p class="mt-5 text-lg opacity-70">{{ h.text }}</p><component :is="tag" class="mt-8" :class="btn" @click="$emit('go')">{{ h.cta }}</component></div>
    <div dir="ltr" class="overflow-hidden rounded-(--d-r) border border-white/10 bg-(--d-card) font-mono text-[0.95rem] leading-8">
      <p class="flex items-center gap-2 border-b border-white/10 px-5 py-3 text-xs opacity-60"><i class="size-3 rounded-full bg-(--d-main)" /><i class="size-3 rounded-full bg-white/25" /><i class="size-3 rounded-full bg-white/25" /><span class="ms-3">raha.ts</span></p>
      <div class="p-6"><p><b class="text-(--d-main)">const</b> raha = {</p><p class="ps-6">role: <i class="text-[#ffb98a] not-italic">'frontend'</i>,</p><p class="ps-6">stack: [<i class="text-[#ffb98a] not-italic">'vue'</i>, <i class="text-[#ffb98a] not-italic">'ts'</i>, <i class="text-[#ffb98a] not-italic">'css'</i>],</p><p class="ps-6">coffee: <b class="text-[#8fd6ff]">true</b>,</p><p class="ps-6">available: <b class="text-[#8fd6ff]">'from May'</b>,</p><p>}</p><p class="mt-4 opacity-50">// 34 projects, all still online</p><p><b class="text-(--d-main)">export default</b> raha<i class="ms-1 inline-block h-5 w-2.5 translate-y-1 bg-(--d-main)" /></p></div>
    </div>
  </div>

  <!-- photographer: a wall of photos -->
  <div v-else-if="h.layout === 'mosaic'" class="grid gap-2 p-2 @3xl:grid-cols-[2fr_1fr]">
    <div class="relative"><DemoPhoto :name="h.photos[0]!" :w="860" :h="720" class="@max-3xl:!aspect-square" /><div class="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent p-8 pt-32 text-white"><p class="opacity-80">{{ h.over }}</p><p class="text-balance text-3xl leading-[1.5] font-black @3xl:text-5xl">{{ h.title }}</p><p class="mt-2 opacity-85">{{ h.text }}</p></div></div>
    <div class="grid gap-2 @max-3xl:grid-cols-3"><DemoPhoto v-for="p in h.photos.slice(1)" :key="p" :name="p" :w="430" :h="235" class="@3xl:!aspect-auto" /></div>
  </div>

  <!-- writer: newspaper columns -->
  <div v-else-if="h.layout === 'editorial'" class="in py-8">
    <div class="border-y-3 border-double border-(--d-ink) py-10 text-center"><p class="font-bold text-(--d-main)">{{ h.over }}</p><p class="text-balance mt-2 text-5xl leading-[1.45] font-black @3xl:text-[6rem]">{{ h.title }}</p></div>
    <div class="mt-8 grid gap-8 @3xl:grid-cols-[2fr_1fr]"><DemoPhoto :name="h.photos[0]!" :w="750" :h="440" class="sepia-30" /><div class="flex flex-col justify-between gap-6 text-xl leading-10"><p class="first-letter:text-(--d-main)">{{ h.text }}</p><component :is="tag" class="w-fit border-b-2 border-(--d-main) font-bold text-(--d-main)" @click="$emit('go')">{{ h.cta }}</component></div></div>
  </div>

  <!-- coach: type stacked over the photo -->
  <div v-else-if="h.layout === 'poster'" class="relative isolate overflow-hidden">
    <DemoPhoto :name="h.photos[0]!" :w="1440" :h="760" class="absolute inset-0 -z-1 !aspect-auto grayscale" /><i class="absolute inset-0 -z-1 bg-linear-to-l from-(--d-bg) via-(--d-bg)/70 to-transparent" />
    <div class="in py-20"><p class="inline-block bg-(--d-main) px-4 py-1 font-bold text-(--d-on)">{{ h.over }}</p><p class="text-balance mt-5 max-w-160 text-6xl leading-[1.3] font-black @3xl:text-[7rem]">{{ h.title }}</p><p class="mt-6 max-w-105 text-lg opacity-80">{{ h.text }}</p><component :is="tag" class="mt-8" :class="btn" @click="$emit('go')">{{ h.cta }}</component></div>
  </div>

  <!-- shop: one product on a stage -->
  <div v-else-if="h.layout === 'product'" class="in grid items-center gap-10 py-10 @3xl:grid-cols-[1fr_1.15fr]">
    <div><p class="font-bold opacity-65">{{ h.over }}</p><p class="text-balance mt-3 text-4xl leading-[1.5] font-black @3xl:text-[3.4rem]">{{ h.title }}</p><p class="text-pretty mt-5 max-w-100 text-lg opacity-75">{{ h.text }}</p><component :is="tag" class="mt-8" :class="btn" @click="$emit('go')"><AppIcon name="bag" :size="19" />{{ h.cta }}</component><div class="mt-10 flex gap-3"><DemoPhoto v-for="(p, i) in h.photos" :key="p" :name="p" :w="96" :h="96" class="w-24 rounded-(--d-btn) border-2" :class="i ? 'border-transparent opacity-70' : 'border-(--d-main)'" /></div></div>
    <DemoPhoto :name="h.photos[0]!" :w="620" :h="600" class="rounded-(--d-r)" />
  </div>

  <!-- bookshop: search first -->
  <div v-else class="in py-12 text-center">
    <p class="font-bold text-(--d-main)">{{ h.over }}</p><p class="text-balance mt-2 text-4xl leading-[1.5] font-black @3xl:text-6xl">{{ h.title }}</p><p class="mt-3 text-lg opacity-70">{{ h.text }}</p>
    <div class="mx-auto mt-7 flex max-w-160 items-center gap-3 rounded-full border-2 border-(--d-main) bg-(--d-card) p-2 ps-6"><AppIcon name="search" /><span class="flex-1 text-start opacity-50">یک رمان کوتاه برای سفر</span><component :is="tag" :class="btn" class="!rounded-full" @click="$emit('go')">{{ h.cta }}</component></div>
    <div class="mt-12 grid grid-cols-2 items-end gap-4 border-b-8 border-(--d-ink)/85 px-3 @3xl:grid-cols-4"><DemoPhoto v-for="(p, i) in h.photos" :key="p" :name="p" :w="270" :h="[340, 290, 370, 310][i]!" class="rounded-t-(--d-btn)" /></div>
  </div>
</template>
