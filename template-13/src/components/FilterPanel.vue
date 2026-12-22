<script setup lang="ts">
import { reactive, ref, watch } from 'vue'
import { ChevronDown, SlidersHorizontal, Search } from 'lucide-vue-next'
import { PRICE_MAX, brands, byCategory, categories, fa, toman, type ShopFilters } from '@templates/storefront'
import Toggle from '@/components/Toggle.vue'

const props = defineProps<{ filters: ShopFilters; count: number }>()
const emit = defineEmits<{ set: [Record<string, string | undefined>]; brand: [string]; clear: [] }>()
const open = reactive<Record<string, boolean>>({ cat: true, price: true, brand: true })
const min = ref(props.filters.min ?? 0)
const max = ref(props.filters.max ?? PRICE_MAX)
watch(() => [props.filters.min, props.filters.max], () => {
  min.value = props.filters.min ?? 0
  max.value = props.filters.max ?? PRICE_MAX
})
const applyPrice = () => emit('set', { min: min.value > 0 ? String(min.value) : undefined, max: max.value < PRICE_MAX ? String(max.value) : undefined })
const q = ref(props.filters.q ?? '')
watch(() => props.filters.q, (v) => (q.value = v ?? ''))
</script>

<template>
  <div class="card divide overflow-hidden">
    <div class="flex items-center justify-between p-4"><p class="flex items-center gap-2 font-black"><SlidersHorizontal class="size-4 text-primary" />فیلترها</p><button class="text-xs font-bold text-hot" @click="emit('clear')">حذف فیلترها</button></div>
    <form class="p-4" @submit.prevent="emit('set', { q: q || undefined })"><div class="relative"><Search class="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted" /><input v-model="q" class="input h-10 pr-9" placeholder="جستجو در نتایج" aria-label="جستجو در نتایج"></div></form>
    <div class="px-4"><Toggle :model-value="!!filters.inStock" label="فقط کالاهای موجود" @update:model-value="(v) => emit('set', { stock: v ? '1' : undefined })" /></div>
    <div class="px-4"><Toggle :model-value="!!filters.discounted" label="فقط تخفیف‌دارها" @update:model-value="(v) => emit('set', { discounted: v ? '1' : undefined })" /></div>
    <div>
      <button class="flex w-full items-center justify-between p-4 text-sm font-bold" :aria-expanded="open.cat" @click="open.cat = !open.cat">دسته‌بندی<ChevronDown class="size-4 transition" :class="open.cat && 'rotate-180'" /></button>
      <div v-if="open.cat" class="space-y-0.5 px-4 pb-4">
        <button class="flex w-full justify-between rounded-lg px-2 py-1.5 text-sm" :class="!filters.category ? 'bg-primary-soft font-bold text-primary' : 'hover:bg-sunken'" @click="emit('set', { category: undefined })">همه</button>
        <button v-for="c in categories" :key="c.slug" class="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-sm" :class="filters.category === c.slug ? 'bg-primary-soft font-bold text-primary' : 'hover:bg-sunken'" @click="emit('set', { category: c.slug })">{{ c.title }}<span class="text-[11px] text-muted">{{ fa(byCategory(c.slug).length) }}</span></button>
      </div>
    </div>
    <div>
      <button class="flex w-full items-center justify-between p-4 text-sm font-bold" :aria-expanded="open.price" @click="open.price = !open.price">محدوده قیمت<ChevronDown class="size-4 transition" :class="open.price && 'rotate-180'" /></button>
      <div v-if="open.price" class="px-4 pb-4">
        <div class="relative h-6">
          <div class="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-line" />
          <div class="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-primary" :style="{ right: (min / PRICE_MAX) * 100 + '%', left: 100 - (max / PRICE_MAX) * 100 + '%' }" />
          <input v-model.number="min" type="range" :min="0" :max="PRICE_MAX" :step="500000" class="range absolute inset-0 w-full" aria-label="حداقل قیمت" @change="applyPrice" @input="min = Math.min(min, max - 500000)">
          <input v-model.number="max" type="range" :min="0" :max="PRICE_MAX" :step="500000" class="range absolute inset-0 w-full" aria-label="حداکثر قیمت" @change="applyPrice" @input="max = Math.max(max, min + 500000)">
        </div>
        <div class="mt-3 flex justify-between text-[11px] text-muted"><span>از {{ toman(min) }}</span><span>تا {{ toman(max) }}</span></div>
      </div>
    </div>
    <div>
      <button class="flex w-full items-center justify-between p-4 text-sm font-bold" :aria-expanded="open.brand" @click="open.brand = !open.brand">برند<ChevronDown class="size-4 transition" :class="open.brand && 'rotate-180'" /></button>
      <div v-if="open.brand" class="space-y-1 px-4 pb-4">
        <label v-for="b in brands" :key="b.slug" class="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm hover:bg-sunken">
          <input type="checkbox" class="size-4 accent-[var(--color-primary)]" :checked="filters.brands?.includes(b.slug)" @change="emit('brand', b.slug)">{{ b.title }}<span class="ms-auto text-[11px] text-muted" dir="ltr">{{ b.en }}</span>
        </label>
      </div>
    </div>
    <p class="p-4 text-center text-xs text-muted">{{ fa(count) }} کالا</p>
  </div>
</template>

<style scoped>
.range { appearance: none; background: transparent; pointer-events: none; }
.range::-webkit-slider-thumb { appearance: none; pointer-events: auto; width: 18px; height: 18px; border-radius: 999px; background: var(--color-surface); border: 3px solid var(--color-primary); cursor: pointer; }
.range::-moz-range-thumb { pointer-events: auto; width: 14px; height: 14px; border-radius: 999px; background: var(--color-surface); border: 3px solid var(--color-primary); cursor: pointer; }
</style>
