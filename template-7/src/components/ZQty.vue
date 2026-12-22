<script setup lang="ts">
import { Plus, Minus } from 'lucide-vue-next'
import { fa } from '@templates/storefront'

const props = withDefaults(defineProps<{ modelValue: number; max?: number; min?: number }>(), { max: 10, min: 0 })
const emit = defineEmits<{ 'update:modelValue': [number] }>()
const set = (v: number) => emit('update:modelValue', Math.min(props.max, Math.max(props.min, v)))
</script>

<template>
  <div class="inline-flex h-10 items-center rounded-full border-[1.5px] border-line">
    <button class="grid h-full w-10 place-items-center disabled:opacity-30" :disabled="modelValue >= max" aria-label="افزایش" @click="set(modelValue + 1)"><Plus class="size-4" /></button>
    <span class="min-w-6 text-center text-sm font-black">{{ fa(modelValue) }}</span>
    <button class="grid h-full w-10 place-items-center disabled:opacity-30" :disabled="modelValue <= min" aria-label="کاهش" @click="set(modelValue - 1)"><Minus class="size-4" /></button>
  </div>
</template>
