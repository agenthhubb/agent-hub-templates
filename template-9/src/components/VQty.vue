<script setup lang="ts">
import { Plus, Minus } from 'lucide-vue-next'

const props = withDefaults(defineProps<{ modelValue: number; max?: number; min?: number }>(), { max: 10, min: 0 })
const emit = defineEmits<{ 'update:modelValue': [number] }>()
const set = (v: number) => emit('update:modelValue', Math.min(props.max, Math.max(props.min, v)))
</script>

<template>
  <div class="inline-flex h-9 items-center overflow-hidden rounded-lg border border-edge bg-panel-2">
    <button class="grid h-full w-8 place-items-center hover:text-volt disabled:opacity-30" :disabled="modelValue >= max" aria-label="افزایش" @click="set(modelValue + 1)"><Plus class="size-3.5" /></button>
    <span class="mono w-8 border-x border-edge text-center text-sm font-bold">{{ modelValue }}</span>
    <button class="grid h-full w-8 place-items-center hover:text-volt disabled:opacity-30" :disabled="modelValue <= min" aria-label="کاهش" @click="set(modelValue - 1)"><Minus class="size-3.5" /></button>
  </div>
</template>
