<script setup lang="ts">
import { computed, inject, ref } from 'vue'
import { photoUrl, type PhotoName } from '@/content/photos'
import { DEMO_LIVE } from './context'

/** `w`×`h` is the slot at full size; gallery cards show it four times smaller and load it at half. */
const props = defineProps<{ name: PhotoName; w: number; h: number }>()
const live = inject(DEMO_LIVE, false)
const failed = ref(false)
const src = computed(() => photoUrl(props.name, props.w * (live ? 1.3 : 0.5), props.h * (live ? 1.3 : 0.5)))
</script>

<template>
  <span class="block overflow-hidden bg-(--d-card)" :style="{ aspectRatio: `${w} / ${h}` }"><img v-if="!failed" :src="src" alt="" class="size-full object-cover" loading="lazy" decoding="async" @error="failed = true" /></span>
</template>
