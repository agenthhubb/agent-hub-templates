<script setup lang="ts">
import { toFaDigits } from '@templates/core'
import { during } from './clock'
import SceneStage from './SceneStage.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import { photoUrl, type PhotoName } from '@/content/photos'

const props = defineProps<{ t: number }>()
interface Good { p: PhotoName; name: string; wood: boolean; price: number }
const goods: Good[] = [{ p: 'sofa', name: 'مبل سبز', wood: false, price: 42 }, { p: 'chair', name: 'صندلی زرد', wood: true, price: 10 }, { p: 'pots', name: 'گلدان', wood: false, price: 1 }, { p: 'living', name: 'میز نشیمن', wood: true, price: 18 }, { p: 'lounge', name: 'ست نشیمن', wood: true, price: 78 }, { p: 'cactus', name: 'کاکتوس', wood: false, price: 1 }]
const max = () => Math.round(80 - 58 * during(props.t, 4.1, 5.6))
/** where a card sits: its place slides as cards before it drop out */
const gone = (g: Good) => Math.max(g.wood ? 0 : during(props.t, 1.7, 2.2), g.price > 22 ? during(props.t, 5.2, 5.7) : 0)
function place(i: number) {
  const slot = goods.slice(0, i).reduce((n, g) => n + 1 - gone(g), 0)
  return { insetInlineStart: `${(slot % 3) * 33.33}%`, top: `${Math.floor(slot + 0.001) >= 3 ? 50 : 0}%`, opacity: 1 - gone(goods[i]!), transform: `scale(${1 - 0.2 * gone(goods[i]!)})` }
}
const left = () => goods.filter((g) => gone(g) < 0.5).length
</script>

<template>
  <SceneStage :t="t" :path="[[0, 500, 470], [1.4, 892, 179], [2.6, 892, 179], [4.1, 713, 306], [5.6, 851, 306], [9, 640, 470]]" :clicks="[1.5]">
    <div class="grid h-full grid-cols-[15rem_1fr]">
      <div class="border-e border-black/8 bg-[#f8f9f1] p-6"><b class="text-lg">فیلترها</b><p class="mt-4 flex items-center gap-3 font-medium"><i class="grid size-6 place-items-center rounded-md border-2" :class="t > 1.6 ? 'border-[#b87700] bg-[#b87700] text-white' : 'border-black/20'"><AppIcon v-if="t > 1.6" name="check" :size="15" :stroke="3" /></i>پایهٔ چوبی</p><p class="mt-3 flex items-center gap-3 font-medium text-black/60"><i class="size-6 rounded-md border-2 border-black/20" />پایهٔ فلزی</p>
        <p class="mt-5 text-black/55">تا {{ toFaDigits(max()) }} میلیون تومان</p><p class="relative mt-4 h-1.5 rounded-full bg-black/10"><i class="absolute inset-y-0 start-0 rounded-full bg-[#ffb21a]" :style="{ width: `${max() / 0.8}%` }" /><i class="absolute -top-2 size-5.5 rounded-full border-3 border-white bg-[#b87700] shadow" :style="{ insetInlineStart: `calc(${max() / 0.8}% - 11px)` }" /></p>
      </div>
      <div class="p-6"><p class="mb-3 text-black/55">{{ toFaDigits(left()) }} محصول</p><div class="relative h-92"><div v-for="(g, i) in goods" :key="g.name" class="absolute h-1/2 w-1/3 p-2" :style="place(i)"><img :src="photoUrl(g.p, 320, 210)" alt="" class="h-30 w-full rounded-xl object-cover" /><b class="mt-1 block truncate">{{ g.name }}</b></div></div></div>
    </div>
  </SceneStage>
</template>
