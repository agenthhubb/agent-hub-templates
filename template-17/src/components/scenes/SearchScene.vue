<script setup lang="ts">
import { during, rise, typed } from './clock'
import SceneStage from './SceneStage.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import { photoUrl, type PhotoName } from '@/content/photos'

defineProps<{ t: number }>()
const rows: Array<[PhotoName, string, string]> = [['sofa', 'مبل سه‌نفرهٔ سبز', '۴۲٬۰۰۰٬۰۰۰'], ['chair', 'مبل تک‌نفرهٔ زرد', '۹٬۸۰۰٬۰۰۰'], ['lounge', 'مبل و میز عسلی', '۷۸٬۰۰۰٬۰۰۰']]
</script>

<template>
  <SceneStage :t="t" :path="[[0, 560, 420], [1, 134, 60], [1.6, 134, 60], [6, 500, 330], [7.2, 560, 348], [9, 560, 348]]" :clicks="[1.1, 7.4]">
    <div class="absolute inset-0 bg-black/45" :style="{ opacity: during(t, 1.2, 1.6) }" />
    <div class="absolute inset-x-28 top-8 rounded-2xl bg-white p-5 shadow-2xl" :style="rise(t, 1.2)">
      <div class="flex h-14 items-center gap-3 rounded-xl border-2 border-[#b87700] px-4 text-lg"><AppIcon name="search" :size="22" /><span>{{ typed('مبل', t, 1.9, 3) }}</span><i class="h-6 w-0.5 bg-[#b87700]" :style="{ opacity: t % 1 < 0.5 ? 1 : 0 }" /></div>
      <div class="overflow-hidden" :style="{ height: `${during(t, 3, 3.6) * 262}px` }">
        <p class="pt-4 pb-2 text-sm text-black/55">۳ محصول، در ۰٫۰۸ ثانیه</p>
        <div v-for="([p, name, price], i) in rows" :key="name" class="flex items-center gap-4 rounded-xl p-2" :class="i === 1 && t > 7 && 'bg-[#f3f4e9]'" :style="rise(t, 3.3 + i * 0.25)"><img :src="photoUrl(p, 120, 90)" alt="" class="h-13 w-17 rounded-lg object-cover" /><b class="flex-1"><mark class="bg-[#ffe08a] text-inherit">مبل</mark>{{ name.slice(3) }}</b><span class="text-black/60">{{ price }} تومان</span></div>
      </div>
    </div>
  </SceneStage>
</template>
