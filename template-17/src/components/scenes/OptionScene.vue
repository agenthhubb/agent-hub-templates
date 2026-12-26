<script setup lang="ts">
import { during } from './clock'
import SceneStage from './SceneStage.vue'
import AppIcon from '@/components/ui/AppIcon.vue'

defineProps<{ t: number }>()
const colours: Array<[string, string]> = [['#2f5d50', 'سبز'], ['#d9a21b', 'خردلی'], ['#a34a32', 'آجری']]
const sizes = ['دونفره', 'سه‌نفره', 'ال']
const colour = (t: number) => (t < 1.6 ? 0 : t < 3 ? 1 : 2)
const size = (t: number) => (t < 4.4 ? 0 : t < 5.6 ? 1 : 2)
const prices = ['۳۱٬۰۰۰٬۰۰۰', '۴۲٬۰۰۰٬۰۰۰', '۵۸٬۰۰۰٬۰۰۰']
</script>

<template>
  <SceneStage :t="t" :path="[[0, 500, 470], [1.5, 372, 266], [2.9, 320, 266], [4.3, 299, 365], [5.5, 214, 365], [7, 252, 442], [9, 252, 442]]" :clicks="[1.6, 3, 4.4, 5.6, 7.1]">
    <div class="grid h-full grid-cols-[1fr_24rem] gap-8 p-7">
      <div class="grid place-items-center rounded-2xl bg-[#f3f4e9]">
        <svg viewBox="0 0 400 220" class="w-[88%]" :style="{ color: colours[colour(t)]![0], transition: 'color .35s' }"><g fill="currentColor" :transform="`translate(200 0) scale(${[0.72, 0.92, 1][size(t)]} 1) translate(-200 0)`"><rect x="40" y="40" width="320" height="100" rx="22" /><rect x="18" y="82" width="56" height="92" rx="20" /><rect x="326" y="82" width="56" height="92" rx="20" /><rect x="60" y="112" width="280" height="62" rx="12" /><path d="M200 114v58M200 46v66" stroke="#0003" stroke-width="3" /><rect x="24" y="168" width="352" height="14" rx="7" fill="#0004" /><path d="M50 182v22M350 182v22" stroke="#5b4630" stroke-width="9" stroke-linecap="round" /><rect v-if="size(t) === 2" x="18" y="120" width="116" height="78" rx="16" /></g></svg>
      </div>
      <div><b class="text-2xl font-black">مبل راحتی کاشانه</b><p class="mt-1 text-2xl font-black text-[#8f5c00]">{{ prices[size(t)] }} <small class="text-base font-medium">تومان</small></p>
        <p class="mt-4 text-black/55">رنگ: {{ colours[colour(t)]![1] }}</p><p class="mt-2 flex gap-3"><i v-for="([c, n], i) in colours" :key="n" class="size-10 rounded-full border-3 border-white" :style="{ background: c, boxShadow: colour(t) === i ? '0 0 0 3px #1d2210' : '0 0 0 1px #0003' }" /></p>
        <p class="mt-4 text-black/55">اندازه</p><p class="mt-2 flex gap-2"><span v-for="(s, i) in sizes" :key="s" class="rounded-xl border-2 px-5 py-2 font-bold" :class="size(t) === i ? 'border-[#1d2210]' : 'border-black/12 text-black/55'">{{ s }}</span></p>
        <p class="mt-6 grid h-14 place-items-center rounded-xl text-lg font-bold" :class="t > 7.3 ? 'bg-[#2f7d4c] text-white' : 'bg-[#ffb21a]'"><span class="flex items-center gap-2" :style="{ opacity: t > 7.3 ? during(t, 7.3, 7.6) : 1 }"><AppIcon :name="t > 7.3 ? 'check' : 'cart'" />{{ t > 7.3 ? 'در سبد شماست' : 'افزودن به سبد' }}</span></p>
      </div>
    </div>
  </SceneStage>
</template>
