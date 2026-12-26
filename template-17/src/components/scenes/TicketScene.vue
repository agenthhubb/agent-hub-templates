<script setup lang="ts">
import { during, rise, typed } from './clock'
import SceneStage from './SceneStage.vue'
import AppIcon from '@/components/ui/AppIcon.vue'

defineProps<{ t: number }>()
const list = [['پیگیری مبل سبز', 'باز'], ['فاکتور رسمی', 'پاسخ داده شد'], ['تغییر نشانی', 'بسته']]
</script>

<template>
  <SceneStage :t="t" :path="[[0, 600, 470], [2.6, 380, 488], [3, 380, 488], [4.9, 85, 489], [9, 240, 420]]" :clicks="[5]">
    <div class="grid h-full grid-cols-[17rem_1fr]">
      <div class="border-e border-black/8 bg-[#f8f9f1] p-4"><b class="block px-2 pb-3 text-lg">تیکت‌های من</b><div v-for="([a, b], i) in list" :key="a" class="mb-2 rounded-xl p-3" :class="i === 0 && 'bg-white shadow-sm'"><b class="block">{{ a }}</b><span class="text-sm" :class="i === 0 ? 'text-[#b87700]' : 'text-black/45'">{{ i === 0 && t > 7 ? 'پاسخ داده شد' : b }}</span></div></div>
      <div class="flex flex-col p-6">
        <div class="flex-1 space-y-3">
          <p class="w-fit max-w-90 rounded-2xl rounded-ss-sm bg-[#f3f4e9] px-4 py-2.5" :style="rise(t, 0.5)">سلام، مبل من کی می‌رسد؟<small class="block text-black/45">۱۰:۱۲</small></p>
          <p class="ms-auto w-fit max-w-90 rounded-2xl rounded-se-sm bg-[#ffe6ad] px-4 py-2.5" :style="rise(t, 1.6)">فردا بین ۱۰ تا ۱۲. راننده پیش از حرکت زنگ می‌زند.<small class="block text-black/45">پشتیبانی، ۱۰:۲۰</small></p>
          <p v-if="t > 5.1" class="w-fit max-w-90 rounded-2xl rounded-ss-sm bg-[#f3f4e9] px-4 py-2.5" :style="rise(t, 5.1)">آسانسور نداریم، طبقهٔ سوم هستیم.<small class="block text-black/45">همین حالا</small></p>
          <p v-if="t > 6 && t < 7" class="ms-auto flex w-fit gap-1.5 rounded-2xl bg-[#ffe6ad] px-4 py-4"><i v-for="n in 3" :key="n" class="size-2 rounded-full bg-black/45" :style="{ transform: `translateY(${Math.sin(t * 9 - n) * 4}px)` }" /></p>
          <p v-if="t > 7" class="ms-auto w-fit max-w-90 rounded-2xl rounded-se-sm bg-[#ffe6ad] px-4 py-2.5" :style="rise(t, 7)">ثبت شد؛ دو نفر برای حمل می‌آیند.<small class="block text-black/45">پشتیبانی</small></p>
        </div>
        <div class="flex h-14 items-center gap-3 rounded-xl border border-black/15 ps-4 pe-2"><span class="flex-1" :class="t < 3 && 'text-black/40'">{{ t < 3 || t > 5.1 ? 'پیام شما' : typed('آسانسور نداریم، طبقهٔ سوم هستیم.', t, 3, 4.7) }}</span><i class="grid size-10 place-items-center rounded-lg bg-[#ffb21a]" :style="{ opacity: 0.5 + 0.5 * during(t, 3, 3.4) }"><AppIcon name="arrow-left" /></i></div>
      </div>
    </div>
  </SceneStage>
</template>
