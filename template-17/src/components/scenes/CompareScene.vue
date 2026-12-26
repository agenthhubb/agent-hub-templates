<script setup lang="ts">
import { during, rise } from './clock'
import SceneStage from './SceneStage.vue'
import { photoUrl, type PhotoName } from '@/content/photos'

defineProps<{ t: number }>()
const items: Array<[PhotoName, string]> = [['sofa', 'مبل سبز'], ['lounge', 'ست نشیمن'], ['chair', 'صندلی زرد']]
const rows = [['جنس', 'مخمل', 'کتان', 'پشم'], ['پایه', 'فلز', 'چوب راش', 'چوب راش'], ['نشیمن', '۳ نفر', '۵ نفر', '۱ نفر'], ['ضمانت', '۲ سال', '۲ سال', '۲ سال']]
</script>

<template>
  <SceneStage :t="t" :path="[[0, 500, 480], [5.2, 882, 193], [9, 882, 193]]" :clicks="[5.4]">
    <div class="p-6">
      <div class="grid grid-cols-[9rem_1fr_1fr_1fr] gap-4">
        <div class="flex items-center gap-2 text-sm"><i class="flex h-6 w-11 rounded-full p-1" :class="t > 5.5 ? 'bg-[#ffb21a]' : 'bg-black/15'"><i class="size-4 rounded-full bg-white" :style="{ marginInlineStart: `${during(t, 5.5, 5.8) * 20}px` }" /></i>فقط تفاوت‌ها</div>
        <div v-for="([p, name], i) in items" :key="name" class="text-center" :style="rise(t, 0.4 + i * 0.4, 0.5, 40)"><img :src="photoUrl(p, 340, 180)" alt="" class="h-29 w-full rounded-xl object-cover" /><b class="mt-1.5 block">{{ name }}</b></div>
      </div>
      <div v-for="(r, i) in rows" :key="r[0]" class="grid grid-cols-[9rem_1fr_1fr_1fr] items-center gap-4 overflow-hidden border-t border-black/8 text-center" :style="{ height: `${i === 3 ? 52 * (1 - during(t, 5.6, 6.1)) : 52}px`, opacity: during(t, 1.8 + i * 0.35, 2.2 + i * 0.35) }"><span class="text-start text-black/50">{{ r[0] }}</span><span v-for="(c, n) in r.slice(1)" :key="n" class="rounded-lg py-1.5 font-bold" :class="t > 6 && 'bg-[#fff0cc]'">{{ c }}</span></div>
    </div>
  </SceneStage>
</template>
