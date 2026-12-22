<script setup lang="ts">
import { ref, watch } from 'vue'
import { Check } from 'lucide-vue-next'
import { DynIcon, brands, byCategory, categories, priceBands, type ShopFilters } from '@templates/storefront'
import VSwitch from '@/components/VSwitch.vue'

const props = defineProps<{ filters: ShopFilters }>()
const emit = defineEmits<{ set: [Record<string, string | undefined>]; brand: [string]; band: [{ min?: number; max?: number }] }>()
const bandOn = (b: { min?: number; max?: number }) => props.filters.min === b.min && props.filters.max === b.max
const q = ref(props.filters.q ?? '')
watch(() => props.filters.q, (v) => (q.value = v ?? ''))
</script>

<template>
  <div class="space-y-5">
    <form @submit.prevent="emit('set', { q: q || undefined })"><p class="kicker mb-2">// search</p><input v-model="q" class="v-input h-10" placeholder="فیلتر بر اساس نام…" aria-label="جستجو"></form>
    <div>
      <p class="kicker mb-2">// category</p>
      <button class="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-sm hover:bg-panel-2" :class="!filters.category && 'text-volt'" @click="emit('set', { category: undefined })">همه دسته‌ها</button>
      <button v-for="c in categories" :key="c.slug" class="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-panel-2" :class="filters.category === c.slug && 'bg-volt/10 font-bold text-volt'" @click="emit('set', { category: c.slug })">
        <DynIcon :name="c.icon" class="size-4 opacity-70" />{{ c.title }}<span class="mono ms-auto text-[10px] text-dim">{{ byCategory(c.slug).length }}</span>
      </button>
    </div>
    <div>
      <p class="kicker mb-2">// brand</p>
      <label v-for="b in brands" :key="b.slug" class="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-panel-2">
        <input type="checkbox" class="peer sr-only" :checked="filters.brands?.includes(b.slug)" @change="emit('brand', b.slug)">
        <span class="grid size-4 place-items-center rounded border border-edge peer-checked:border-volt peer-checked:bg-volt"><Check class="size-3 text-white" /></span>
        {{ b.title }}<span class="mono ms-auto text-[10px] text-dim">{{ b.en }}</span>
      </label>
    </div>
    <div>
      <p class="kicker mb-2">// price</p>
      <div class="grid gap-1"><button v-for="b in priceBands" :key="b.label" class="v-chip justify-between" :class="bandOn(b) && 'v-chip-on'" @click="emit('band', b)">{{ b.label }}</button></div>
    </div>
    <div class="rows border-t border-edge">
      <VSwitch :model-value="!!filters.inStock" label="فقط موجود" @update:model-value="(v) => emit('set', { stock: v ? '1' : undefined })" />
      <VSwitch :model-value="!!filters.discounted" label="فقط تخفیف‌دار" @update:model-value="(v) => emit('set', { discounted: v ? '1' : undefined })" />
    </div>
  </div>
</template>
