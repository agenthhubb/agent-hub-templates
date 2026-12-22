<script setup lang="ts">
import { Plus, Minus, Trash2 } from 'lucide-vue-next'
import { fa } from '@templates/storefront'

const props = withDefaults(defineProps<{ modelValue: number; max?: number; size?: 'sm' | 'md' }>(), { max: 10, size: 'md' })
const emit = defineEmits<{ 'update:modelValue': [number] }>()
const set = (v: number) => emit('update:modelValue', Math.min(props.max, Math.max(0, v)))
</script>

<template>
  <div class="inline-flex items-center rounded-xl border border-line bg-card" :class="size === 'sm' ? 'h-9' : 'h-11'">
    <button class="grid h-full w-9 place-items-center text-brand-600 disabled:opacity-30" :disabled="modelValue >= max" aria-label="افزایش" @click="set(modelValue + 1)"><Plus class="size-4" /></button>
    <span class="min-w-6 text-center text-sm font-bold">{{ fa(modelValue) }}</span>
    <button class="grid h-full w-9 place-items-center text-brand-600" :aria-label="modelValue === 1 ? 'حذف' : 'کاهش'" @click="set(modelValue - 1)">
      <Trash2 v-if="modelValue === 1" class="size-4" /><Minus v-else class="size-4" />
    </button>
  </div>
</template>
