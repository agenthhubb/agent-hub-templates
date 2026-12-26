<script setup lang="ts">
import { during } from './clock'
import SceneStage from './SceneStage.vue'
import AppIcon from '@/components/ui/AppIcon.vue'

defineProps<{ t: number }>()
const orders = [['۱۰۴۲', 'ا. کریمی', '۴۲٬۰۰۰٬۰۰۰'], ['۱۰۴۱', 'س. احمدی', '۹٬۸۰۰٬۰۰۰'], ['۱۰۴۰', 'م. رضایی', '۵۲۰٬۰۰۰'], ['۱۰۳۹', 'ن. صادقی', '۱٬۲۴۰٬۰۰۰']]
const picked = (t: number, i: number) => t > 1 + i * 0.45
const out = (t: number, n: number) => during(t, 4 + n * 0.8, 5.4 + n * 0.8)
</script>

<template>
  <SceneStage :t="t" :path="[[0, 700, 470], [0.9, 884, 202], [1.4, 884, 250], [1.85, 884, 298], [2.3, 884, 346], [3.6, 156, 138], [9, 300, 470]]" :clicks="[1, 1.45, 1.9, 2.35, 3.7]">
    <div class="p-6">
      <div class="mb-4 flex items-center justify-between"><b class="text-xl font-black">سفارش‌ها</b><span class="flex h-11 items-center gap-2 rounded-xl px-4 font-bold" :class="t > 2.4 ? 'bg-[#ffb21a]' : 'bg-black/8 text-black/40'"><AppIcon name="printer" />چاپ فاکتور و برچسب</span></div>
      <p v-for="([id, who, sum], i) in orders" :key="id" class="flex h-12 items-center gap-5 border-t border-black/8 px-2" :class="picked(t, i) && 'bg-[#fff6df]'"><i class="grid size-6 place-items-center rounded-md border-2" :class="picked(t, i) ? 'border-[#b87700] bg-[#b87700] text-white' : 'border-black/20'"><AppIcon v-if="picked(t, i)" name="check" :size="15" :stroke="3" /></i><b>#{{ id }}</b><span class="flex-1">{{ who }}</span><span class="text-black/60">{{ sum }} تومان</span></p>
    </div>
    <div v-for="n in 3" :key="n" class="absolute w-56 rounded-md bg-white p-4 text-sm shadow-2xl" :style="{ insetInlineStart: `${70 + (n - 1) * 262}px`, bottom: `${-300 + out(t, n - 1) * 345}px`, transform: `rotate(${(n - 2) * 2.5}deg)` }">
      <b class="flex justify-between border-b border-dashed border-black/25 pb-2"><span>{{ n === 2 ? 'برچسب پستی' : 'فاکتور فروش' }}</span><span>#{{ orders[n - 1]![0] }}</span></b>
      <p class="mt-2">{{ orders[n - 1]![1] }}</p><p class="text-black/55">تهران، خیابان نمونه</p>
      <p v-if="n !== 2" class="mt-2 flex justify-between font-bold"><span>جمع</span><span>{{ orders[n - 1]![2] }}</span></p>
      <svg viewBox="0 0 100 22" class="mt-3 w-full" fill="#1d2210"><rect v-for="b in 30" :key="b" :x="b * 3.200" y="0" :width="(b * 7) % 3 ? 1 : 2" height="22" /></svg>
    </div>
  </SceneStage>
</template>
