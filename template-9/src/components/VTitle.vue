<script setup lang="ts">
import { ArrowLeft } from 'lucide-vue-next'

defineProps<{ title: string; code?: string; to?: string }>()
</script>

<template>
  <div class="mb-5 flex items-end justify-between gap-4 border-b border-edge pb-3">
    <div>
      <p v-if="code" class="kicker">// {{ code }}</p>
      <h2 class="mt-1 text-xl font-black md:text-2xl">{{ title }}</h2>
    </div>
    <slot name="end"><RouterLink v-if="to" :to="to" class="mono flex items-center gap-1 text-xs font-semibold text-volt hover:underline">VIEW ALL <ArrowLeft class="size-3.5" /></RouterLink></slot>
  </div>
</template>
