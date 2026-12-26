<script setup lang="ts">
import { during, rise } from './clock'
import SceneStage from './SceneStage.vue'
import AppIcon from '@/components/ui/AppIcon.vue'

defineProps<{ t: number }>()
const stops: Array<[string, string, string]> = [['check', 'ثبت شد', 'شنبه، ۹:۱۰'], ['package', 'بسته‌بندی', 'شنبه، ۱۴:۳۰'], ['truck', 'در راه', 'یکشنبه، ۸:۰۰'], ['home', 'تحویل', 'یکشنبه، ۱۱:۲۰']]
const reach = (t: number) => (during(t, 1.6, 2.8) + during(t, 3.4, 4.8) + during(t, 5.4, 7)) / 3
</script>

<template>
  <SceneStage :t="t">
    <div class="p-9">
      <p class="flex items-center justify-between" :style="rise(t, 0.2)"><b class="text-2xl font-black">سفارش #۱۰۴۲</b><span class="rounded-full px-5 py-1.5 font-bold" :class="t > 7 ? 'bg-[#d9f0df] text-[#1f6a3b]' : 'bg-[#fff0cc] text-[#8f5c00]'">{{ t > 7 ? 'تحویل داده شد' : t > 4.8 ? 'در راه' : 'در حال آماده‌سازی' }}</span></p>
      <div class="relative mt-16 px-10" :style="rise(t, 0.5)">
        <i class="absolute inset-x-26 top-8 h-1.5 rounded-full bg-black/8" /><i class="absolute start-26 top-8 h-1.5 rounded-full bg-[#ffb21a]" :style="{ width: `calc((100% - 13rem) * ${reach(t)})` }" />
        <i class="absolute top-[-1.900rem] z-1 text-[#8f5c00]" :style="{ insetInlineStart: `calc(5.560rem + (100% - 13rem) * ${reach(t)})` }"><AppIcon name="truck" :size="30" class="-scale-x-100" /></i>
        <div class="relative flex justify-between"><div v-for="([icon, name, time], i) in stops" :key="name" class="w-32 text-center"><i class="mx-auto grid size-17 place-items-center rounded-full border-4 border-white" :class="reach(t) >= i / 3 - 0.01 ? 'bg-[#ffb21a]' : 'bg-[#eceeda] text-black/40'"><AppIcon :name="icon" :size="26" /></i><b class="mt-3 block">{{ name }}</b><span class="text-sm text-black/50" :style="{ opacity: reach(t) >= i / 3 - 0.01 ? 1 : 0 }">{{ time }}</span></div></div>
      </div>
      <p class="mt-10 flex items-center gap-3 rounded-xl bg-[#f3f4e9] px-6 py-4 text-lg" :style="rise(t, 5.4)"><AppIcon name="message" />پیامک: «سفارش شما راه افتاد. راننده پیش از رسیدن زنگ می‌زند.»</p>
    </div>
  </SceneStage>
</template>
