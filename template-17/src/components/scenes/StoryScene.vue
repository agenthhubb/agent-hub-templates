<script setup lang="ts">
import { during } from './clock'
import SceneStage from './SceneStage.vue'
import { photoUrl, type PhotoName } from '@/content/photos'

defineProps<{ t: number }>()
const stories: Array<[PhotoName, string]> = [['chair', 'تازه‌ها'], ['pots', 'گلدان‌ها'], ['living', 'خانهٔ شما'], ['sofa', 'حراج'], ['lounge', 'پشت صحنه'], ['latte', 'کافه']]
const at = (t: number) => Math.min(2, Math.max(0, Math.floor((t - 2) / 2.2)))
</script>

<template>
  <SceneStage :t="t" :path="[[0, 500, 430], [1.4, 849, 172], [2, 849, 172], [3.8, 410, 330], [9, 410, 330]]" :clicks="[1.6, 4.1, 6.3]">
    <div class="flex justify-between px-8 pt-8"><span v-for="([p, name], i) in stories" :key="name" class="text-center text-sm"><i class="block rounded-full border-3 p-1" :class="i <= (t > 2 ? at(t) : -1) ? 'border-black/15' : 'border-[#ffb21a]'"><img :src="photoUrl(p, 180, 180)" alt="" class="size-20 rounded-full object-cover" /></i><span class="mt-2 block font-bold">{{ name }}</span></span></div>
    <div class="mx-8 mt-7 h-40 rounded-xl bg-[#eceeda]" />
    <div class="absolute inset-0 grid place-items-center bg-black/70" :style="{ opacity: during(t, 1.7, 2.1) }">
      <div class="relative h-105 w-60 overflow-hidden rounded-2xl bg-black" :style="{ transform: `scale(${0.7 + 0.3 * during(t, 1.7, 2.1)})` }">
        <img :key="at(t)" :src="photoUrl(stories[at(t)]![0], 480, 840)" alt="" class="size-full object-cover" />
        <div class="absolute inset-x-3 top-3 flex gap-1.5"><i v-for="n in 3" :key="n" class="h-1 flex-1 overflow-hidden rounded-full bg-white/40"><i class="block h-full bg-white" :style="{ width: `${Math.min(1, Math.max(0, (t - 2 - (n - 1) * 2.2) / 2.2)) * 100}%` }" /></i></div>
        <p class="absolute inset-x-3 bottom-3 rounded-xl bg-white p-3 text-center font-bold">{{ ['صندلی زرد', 'سه گلدان سفالی', 'نور عصر'][at(t)] }}<span class="mt-1.5 block rounded-lg bg-[#ffb21a] py-1 text-sm">دیدن محصول</span></p>
      </div>
    </div>
  </SceneStage>
</template>
