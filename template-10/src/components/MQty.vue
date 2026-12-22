<script setup lang="ts">
import { fa } from '@templates/storefront'

const props = withDefaults(defineProps<{ modelValue: number; max?: number; min?: number }>(), { max: 10, min: 0 })
const emit = defineEmits<{ 'update:modelValue': [number] }>()
const set = (v: number) => emit('update:modelValue', Math.min(props.max, Math.max(props.min, v)))
</script>

<template>
  <div class="inline-flex h-8 items-center border border-soft text-sm">
    <button class="h-full w-8 hover:bg-sub disabled:opacity-30" :disabled="modelValue >= max" aria-label="افزایش" @click="set(modelValue + 1)">+</button>
    <span class="num w-8 text-center">{{ fa(modelValue) }}</span>
    <button class="h-full w-8 hover:bg-sub disabled:opacity-30" :disabled="modelValue <= min" aria-label="کاهش" @click="set(modelValue - 1)">−</button>
  </div>
</template>
