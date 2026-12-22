<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { Play, X, ArrowUpLeft } from 'lucide-vue-next'
import { products, stories, toman } from '@templates/storefront'
import ZTitle from '@/components/ZTitle.vue'

const reels = stories.slice(0, 8).map((s, i) => ({ ...s, product: products[(i * 3) % products.length]! }))
const open = ref<number | null>(null)
const progress = ref(0)
let t: ReturnType<typeof setInterval> | undefined
function play(i: number) {
  open.value = i
  progress.value = 0
  clearInterval(t)
  t = setInterval(() => {
    progress.value += 1.5
    if (progress.value >= 100) open.value! < reels.length - 1 ? play(open.value! + 1) : close()
  }, 80)
}
function close() {
  clearInterval(t)
  open.value = null
}
onBeforeUnmount(() => clearInterval(t))
const cur = computed(() => (open.value === null ? null : reels[open.value]))
</script>

<template>
  <section>
    <ZTitle eyebrow="ویترین ویدیویی" title="ببین، بعد بخر" />
    <div class="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 md:-mx-8 md:px-8">
      <button v-for="(r, i) in reels" :key="r.id" class="group relative aspect-[9/14] w-40 shrink-0 overflow-hidden rounded-[1.5rem] bg-soft md:w-52" @click="play(i)">
        <img :src="r.image.replace('w=300', 'w=600')" :alt="r.title" class="size-full object-cover transition duration-700 group-hover:scale-105" loading="lazy">
        <span class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent" />
        <span class="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-white/20 text-white backdrop-blur"><Play class="size-4 fill-white" /></span>
        <span class="absolute inset-x-3 bottom-3 text-right text-sm font-black text-white">{{ r.title }}</span>
      </button>
    </div>
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="cur" class="fixed inset-0 z-[75] grid place-items-center bg-black/90 p-4" @click.self="close">
          <div class="relative aspect-[9/16] h-[88dvh] max-w-full overflow-hidden rounded-[2rem] bg-black">
            <img :src="cur.image.replace('w=300', 'w=1000')" :alt="cur.title" class="size-full object-cover">
            <div class="absolute inset-x-4 top-4 h-1 overflow-hidden rounded-full bg-white/25"><div class="h-full bg-white" :style="{ width: progress + '%' }" /></div>
            <button class="absolute left-4 top-8 grid size-10 place-items-center rounded-full bg-white/15 text-white" aria-label="بستن" @click="close"><X class="size-5" /></button>
            <RouterLink :to="`/product/${cur.product.slug}`" class="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-2xl bg-white p-3 text-[#121212]" @click="close">
              <img :src="cur.product.image" alt="" class="size-14 rounded-xl object-cover">
              <span class="min-w-0 flex-1"><span class="line-clamp-1 text-sm font-black">{{ cur.product.en }}</span><span class="text-xs">{{ toman(cur.product.price) }}</span></span>
              <ArrowUpLeft class="size-5" />
            </RouterLink>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>
