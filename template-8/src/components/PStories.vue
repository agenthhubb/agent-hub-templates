<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { X } from 'lucide-vue-next'
import { stories } from '@templates/storefront'

const open = ref<number | null>(null)
const seen = ref<number[]>([])
const cur = computed(() => (open.value === null ? null : stories[open.value]))
const progress = ref(0)
let t: ReturnType<typeof setInterval> | undefined
function show(i: number) {
  open.value = i
  progress.value = 0
  if (!seen.value.includes(stories[i]!.id)) seen.value.push(stories[i]!.id)
  clearInterval(t)
  t = setInterval(() => {
    progress.value += 2
    if (progress.value >= 100) open.value! < stories.length - 1 ? show(open.value! + 1) : close()
  }, 90)
}
function close() {
  clearInterval(t)
  open.value = null
}
onBeforeUnmount(() => clearInterval(t))
</script>

<template>
  <div class="no-scrollbar flex gap-4 overflow-x-auto px-1 py-2">
    <button v-for="(s, i) in stories" :key="s.id" class="flex w-20 shrink-0 flex-col items-center gap-2" @click="show(i)">
      <span class="rounded-[1.6rem] p-[3px] transition" :class="seen.includes(s.id) ? 'bg-primary/15' : 'bg-gradient-to-tr from-primary via-[#e46fb1] to-peach'">
        <img :src="s.image" :alt="s.title" class="size-[72px] rounded-[1.4rem] border-[3px] border-page object-cover" loading="lazy">
      </span>
      <span class="line-clamp-1 text-[11px] font-semibold">{{ s.title }}</span>
    </button>
  </div>
  <Teleport to="body">
    <Transition name="zoom">
      <div v-if="cur" class="fixed inset-0 z-[80] grid place-items-center bg-ink/80 p-4 backdrop-blur-xl" @click.self="close">
        <div class="relative aspect-[9/16] h-[86dvh] max-w-full overflow-hidden rounded-[2.25rem]">
          <img :src="cur.image.replace('w=300', 'w=900')" :alt="cur.title" class="size-full object-cover">
          <div class="absolute inset-x-4 top-4 h-1 overflow-hidden rounded-full bg-white/30"><div class="h-full bg-white" :style="{ width: progress + '%' }" /></div>
          <button class="glass absolute left-4 top-8 grid size-10 place-items-center rounded-full text-white" aria-label="بستن" @click="close"><X class="size-5" /></button>
          <div class="glass absolute inset-x-4 bottom-4 rounded-3xl p-4 text-white">
            <p class="font-black">{{ cur.title }}</p>
            <RouterLink to="/shop" class="p-btn mt-3 w-full bg-white text-[#1d1a33]" @click="close">مشاهده کالاها</RouterLink>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
