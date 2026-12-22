<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { X, ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { stories } from '@templates/storefront'

const seen = ref<number[]>(stories.filter((s) => s.seen).map((s) => s.id))
const open = ref<number | null>(null)
const progress = ref(0)
let timer: ReturnType<typeof setInterval> | undefined

const current = computed(() => (open.value === null ? null : stories[open.value]))
function show(i: number) {
  open.value = i
  progress.value = 0
  const s = stories[i]
  if (s && !seen.value.includes(s.id)) seen.value.push(s.id)
  clearInterval(timer)
  timer = setInterval(() => {
    progress.value += 2
    if (progress.value >= 100) next()
  }, 100)
}
function next() {
  if (open.value === null) return
  if (open.value < stories.length - 1) show(open.value + 1)
  else close()
}
function prev() {
  if (open.value && open.value > 0) show(open.value - 1)
}
function close() {
  clearInterval(timer)
  open.value = null
}
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <div class="no-scrollbar flex gap-4 overflow-x-auto py-2">
    <button v-for="(s, i) in stories" :key="s.id" class="flex w-[76px] shrink-0 flex-col items-center gap-2" @click="show(i)">
      <span class="rounded-full p-[3px]" :class="seen.includes(s.id) ? 'bg-line' : 'bg-gradient-to-tr from-brand-600 via-brand-400 to-amber-400'">
        <img :src="s.image" :alt="s.title" class="size-[70px] rounded-full border-[3px] border-page object-cover" loading="lazy">
      </span>
      <span class="line-clamp-1 text-[11px] font-medium">{{ s.title }}</span>
    </button>
  </div>

  <Teleport to="body">
    <Transition name="fade">
      <div v-if="current" class="fixed inset-0 z-[70] grid place-items-center bg-black/90" @click.self="close">
        <div class="relative aspect-[9/16] h-[86dvh] max-w-[94vw] overflow-hidden rounded-3xl bg-black">
          <img :src="current.image.replace('w=300', 'w=900')" :alt="current.title" class="size-full object-cover">
          <div class="absolute inset-x-3 top-3 flex gap-1">
            <span v-for="(s, i) in stories" :key="s.id" class="h-1 flex-1 overflow-hidden rounded-full bg-white/30">
              <span class="block h-full bg-white" :style="{ width: i < open! ? '100%' : i === open ? progress + '%' : '0%' }" />
            </span>
          </div>
          <div class="absolute inset-x-4 top-7 flex items-center gap-2 text-white">
            <img :src="current.image" alt="" class="size-8 rounded-full object-cover">
            <span class="text-sm font-bold">{{ current.title }}</span>
            <button class="ms-auto" aria-label="بستن" @click="close"><X class="size-6" /></button>
          </div>
          <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-20 text-white">
            <p class="text-lg font-bold">{{ current.title }}</p>
            <RouterLink to="/shop" class="btn mt-3 bg-white text-black" @click="close">مشاهده محصولات</RouterLink>
          </div>
          <button class="absolute inset-y-0 right-0 w-1/3" aria-label="قبلی" @click="prev" />
          <button class="absolute inset-y-0 left-0 w-1/3" aria-label="بعدی" @click="next" />
        </div>
        <button class="absolute right-6 top-1/2 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white md:grid" aria-label="قبلی" @click="prev"><ChevronRight /></button>
        <button class="absolute left-6 top-1/2 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white md:grid" aria-label="بعدی" @click="next"><ChevronLeft /></button>
      </div>
    </Transition>
  </Teleport>
</template>
