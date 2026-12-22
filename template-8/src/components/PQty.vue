<script setup lang="ts">
import { Plus, Minus, Trash2 } from 'lucide-vue-next'
import { fa } from '@templates/storefront'

const props = withDefaults(defineProps<{ modelValue: number; max?: number; min?: number }>(), { max: 10, min: 0 })
const emit = defineEmits<{ 'update:modelValue': [number] }>()
const set = (v: number) => emit('update:modelValue', Math.min(props.max, Math.max(props.min, v)))
</script>

<template>
  <div class="inline-flex h-9 items-center gap-1 rounded-full bg-primary/[.08] p-1">
    <button class="grid size-7 place-items-center rounded-full bg-card text-primary shadow-sm disabled:opacity-40" :disabled="modelValue >= max" aria-label="افزایش" @click="set(modelValue + 1)"><Plus class="size-3.5" /></button>
    <span class="min-w-6 text-center text-sm font-black">{{ fa(modelValue) }}</span>
    <button class="grid size-7 place-items-center rounded-full bg-card text-primary shadow-sm disabled:opacity-40" :disabled="modelValue <= min" :aria-label="modelValue === 1 && min === 0 ? 'حذف' : 'کاهش'" @click="set(modelValue - 1)">
      <Trash2 v-if="modelValue === 1 && min === 0" class="size-3.5" /><Minus v-else class="size-3.5" />
    </button>
  </div>
</template>
