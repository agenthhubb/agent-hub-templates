<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ChevronDown, Check } from 'lucide-vue-next'
import { PRICE_MAX, brands, byCategory, categories, fa, type ShopFilters } from '@templates/storefront'
import Toggle from '@/components/Toggle.vue'

const props = defineProps<{ filters: ShopFilters }>()
const priceMin = defineModel<number>('priceMin', { required: true })
const priceMax = defineModel<number>('priceMax', { required: true })
const emit = defineEmits<{ category: [string | undefined]; brand: [string]; price: []; stock: [boolean]; discounted: [boolean] }>()
const open = reactive({ cat: true, brand: true, price: true })
const brandQuery = ref('')
const brandList = computed(() => brands.filter((b) => b.title.includes(brandQuery.value) || b.en.toLowerCase().includes(brandQuery.value.toLowerCase())))
const step = 500_000
</script>

<template>
  <div class="divide-line">
    <section class="py-3">
      <button class="flex w-full items-center justify-between py-1 text-sm font-bold" @click="open.cat = !open.cat">دسته‌بندی <ChevronDown class="size-4 transition" :class="open.cat && 'rotate-180'" /></button>
      <ul v-show="open.cat" class="mt-2 space-y-0.5">
        <li><button class="w-full rounded-lg px-2 py-1.5 text-right text-sm" :class="!filters.category ? 'font-bold text-brand-600' : 'text-muted hover:text-ink'" @click="emit('category', undefined)">همه کالاها</button></li>
        <li v-for="c in categories" :key="c.slug">
          <button class="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-sm" :class="filters.category === c.slug ? 'bg-brand-50 font-bold text-brand-600 dark:bg-brand-500/10' : 'text-muted hover:text-ink'" @click="emit('category', c.slug)">
            {{ c.title }} <span class="text-[11px] opacity-60">{{ fa(byCategory(c.slug).length) }}</span>
          </button>
        </li>
      </ul>
    </section>

    <section class="py-3">
      <button class="flex w-full items-center justify-between py-1 text-sm font-bold" @click="open.brand = !open.brand">برند <ChevronDown class="size-4 transition" :class="open.brand && 'rotate-180'" /></button>
      <div v-show="open.brand" class="mt-2">
        <input v-model="brandQuery" class="input mb-2 h-10 text-xs" placeholder="جستجوی برند">
        <label v-for="b in brandList" :key="b.slug" class="flex cursor-pointer items-center gap-3 rounded-lg px-1 py-2 text-sm">
          <input type="checkbox" class="peer sr-only" :checked="filters.brands?.includes(b.slug)" @change="emit('brand', b.slug)">
          <span class="grid size-5 place-items-center rounded-md border-2 border-line text-transparent transition peer-checked:border-brand-500 peer-checked:bg-brand-500 peer-checked:text-white"><Check class="size-3.5" stroke-width="3" /></span>
          <span class="flex-1">{{ b.title }}</span>
          <span class="text-xs text-muted" dir="ltr">{{ b.en }}</span>
        </label>
      </div>
    </section>

    <section class="py-3">
      <button class="flex w-full items-center justify-between py-1 text-sm font-bold" @click="open.price = !open.price">محدوده قیمت <ChevronDown class="size-4 transition" :class="open.price && 'rotate-180'" /></button>
      <div v-show="open.price" class="mt-3 space-y-3">
        <div class="relative h-6">
          <div class="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-line" />
          <div class="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-brand-500" :style="{ right: (priceMin / PRICE_MAX) * 100 + '%', left: 100 - (priceMax / PRICE_MAX) * 100 + '%' }" />
          <input v-model.number="priceMin" type="range" :min="0" :max="PRICE_MAX" :step="step" class="range" aria-label="حداقل قیمت" @change="priceMin = Math.min(priceMin, priceMax - step); emit('price')">
          <input v-model.number="priceMax" type="range" :min="0" :max="PRICE_MAX" :step="step" class="range" aria-label="حداکثر قیمت" @change="priceMax = Math.max(priceMax, priceMin + step); emit('price')">
        </div>
        <div class="grid grid-cols-2 gap-2 text-xs">
          <div class="rounded-xl bg-page p-2.5"><p class="text-muted">از</p><p class="mt-0.5 font-bold">{{ fa(priceMin) }}</p></div>
          <div class="rounded-xl bg-page p-2.5"><p class="text-muted">تا</p><p class="mt-0.5 font-bold">{{ fa(priceMax) }}</p></div>
        </div>
      </div>
    </section>

    <section class="py-1">
      <Toggle :model-value="!!filters.inStock" label="فقط کالاهای موجود" @update:model-value="(v) => emit('stock', v)" />
      <Toggle :model-value="!!filters.discounted" label="فقط تخفیف‌دارها" @update:model-value="(v) => emit('discounted', v)" />
    </section>
  </div>
</template>

<style scoped>
.range { position: absolute; inset: 0; width: 100%; appearance: none; background: transparent; pointer-events: none; direction: rtl; }
.range::-webkit-slider-thumb { appearance: none; pointer-events: auto; width: 20px; height: 20px; border-radius: 999px; background: #fff; border: 3px solid var(--color-brand-500); box-shadow: 0 2px 6px rgb(0 0 0 / .15); cursor: grab; }
.range::-moz-range-thumb { pointer-events: auto; width: 16px; height: 16px; border-radius: 999px; background: #fff; border: 3px solid var(--color-brand-500); cursor: grab; }
</style>
