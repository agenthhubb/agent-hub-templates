<script setup lang="ts">
import { during, rise } from './clock'
import SceneStage from './SceneStage.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import { photoUrl } from '@/content/photos'

defineProps<{ t: number }>()
const tabs: Array<[string, string]> = [['sofa', 'نشیمن'], ['home', 'اتاق خواب'], ['leaf', 'بالکن']]
const lists = [['مبل', 'میز جلومبلی', 'فرش', 'چراغ ایستاده'], ['تخت', 'پاتختی', 'روتختی', 'آینه'], ['صندلی', 'گلدان', 'میز تاشو', 'سایه‌بان']]
const shots = ['sofa', 'lounge', 'pots'] as const
const tabAt = (t: number) => (t < 3.4 ? 0 : t < 5.8 ? 1 : 2)
</script>

<template>
  <SceneStage :t="t" :path="[[0, 420, 430], [1, 727, 60], [2.4, 727, 60], [3.3, 800, 187], [4.8, 800, 187], [5.7, 800, 239], [9, 560, 250]]">
    <div class="absolute inset-x-0 top-0 flex h-76 border-b border-black/8 bg-white shadow-xl" :style="{ clipPath: `inset(0 0 ${(1 - during(t, 1.1, 1.6)) * 100}% 0)` }">
      <div class="w-52 bg-[#f3f4e9] p-4"><p v-for="([icon, name], i) in tabs" :key="name" class="flex h-13 items-center gap-3 rounded-xl px-4 font-bold" :class="tabAt(t) === i ? 'bg-[#ffb21a]' : 'text-black/60'"><AppIcon :name="icon" />{{ name }}</p></div>
      <div :key="tabAt(t)" class="grid flex-1 grid-cols-[1fr_1fr_16rem] gap-6 p-6">
        <div v-for="c in 2" :key="c"><b class="text-black/45">{{ c === 1 ? 'دسته‌ها' : 'پرطرفدار' }}</b><p v-for="(l, i) in lists[tabAt(t)]!.slice(0, c === 1 ? 4 : 3)" :key="l" class="mt-2.5 font-medium" :style="rise(t, [1.4, 3.4, 5.8][tabAt(t)]! + i * 0.07 + c * 0.1, 0.3)">{{ c === 1 ? l : `${l} تازه` }}</p></div>
        <img :src="photoUrl(shots[tabAt(t)]!, 400, 380)" alt="" class="size-full rounded-xl object-cover" />
      </div>
    </div>
    <div class="grid h-full grid-cols-3 gap-5 p-7" :style="{ opacity: 1 - 0.75 * during(t, 1.1, 1.6) }"><i v-for="n in 6" :key="n" class="rounded-xl bg-[#eceeda]" /></div>
  </SceneStage>
</template>
