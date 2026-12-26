<script setup lang="ts">
import { during, rise, typed } from './clock'
import SceneStage from './SceneStage.vue'
import AppIcon from '@/components/ui/AppIcon.vue'

defineProps<{ t: number }>()
const code = ['۴', '۷', '۱', '۹', '۲']
</script>

<template>
  <SceneStage :t="t" :path="[[0, 300, 440], [0.9, 102, 60], [3.4, 102, 60], [4.3, 480, 352], [9, 640, 430]]" :clicks="[1, 4.5]">
    <div class="absolute inset-0 bg-black/45" :style="{ opacity: during(t, 1.1, 1.5) }" />
    <div class="absolute inset-x-60 top-10 rounded-2xl bg-white p-8 text-center shadow-2xl" :style="rise(t, 1.1)">
      <template v-if="t < 4.8">
        <b class="text-2xl font-black">ورود یا ثبت‌نام</b><p class="mt-1 text-black/55">فقط شمارهٔ موبایل لازم است</p>
        <p dir="ltr" class="mt-5 flex h-14 items-center justify-center rounded-xl border-2 border-[#b87700] text-2xl tracking-widest">{{ typed('۰۹۱۲ ۰۰۰ ۰۰۰۰', t, 2, 3.6) }}</p>
        <p class="mt-4 grid h-13 place-items-center rounded-xl bg-[#ffb21a] text-lg font-bold" :style="{ transform: `scale(${1 - 0.04 * during(t, 4.4, 4.5) + 0.04 * during(t, 4.6, 4.7)})` }">فرستادن کد</p>
      </template>
      <template v-else-if="t < 7.6">
        <b class="text-2xl font-black">کد پیامک‌شده</b><p class="mt-1 text-black/55">به ۰۹۱۲ ۰۰۰ ۰۰۰۰ فرستادیم</p>
        <p dir="ltr" class="mt-6 flex justify-center gap-2.5"><span v-for="(c, i) in code" :key="i" class="grid h-16 w-13 place-items-center rounded-xl border-2 text-2xl font-black" :class="t > 5.4 + i * 0.35 ? 'border-[#b87700]' : 'border-black/12'">{{ t > 5.4 + i * 0.35 ? c : '' }}</span></p>
      </template>
      <div v-else class="py-7" :style="rise(t, 7.6)"><i class="mx-auto grid size-18 place-items-center rounded-full bg-[#2f7d4c] text-white"><AppIcon name="check" :size="38" /></i><b class="mt-4 block text-2xl font-black">خوش آمدید</b><p class="text-black/55">رمز عبوری در کار نبود.</p></div>
    </div>
  </SceneStage>
</template>
