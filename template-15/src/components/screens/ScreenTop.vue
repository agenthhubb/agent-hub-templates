<script setup lang="ts">
import AppIcon from '@/components/ui/AppIcon.vue'
import FaceDot from './FaceDot.vue'
</script>

<template>
  <div class="flex gap-2 text-white">
    <p class="flex h-7 flex-1 items-center gap-2 rounded bg-primary px-3 text-[10px]"><AppIcon name="campaign" :size="13" />نسخهٔ تازه رسید: حالا همیار، گفتگوهای طولانی را هم خلاصه می‌کند.</p>
    <p class="flex h-7 items-center gap-1.5 rounded bg-primary px-3 text-[10px]"><AppIcon name="languages" :size="13" />فارسی<AppIcon name="chevron-down" :size="10" /></p>
    <p class="grid h-7 w-7 place-items-center rounded bg-primary"><AppIcon name="campaign" :size="13" /></p>
    <p class="flex h-7 items-center gap-1.5 rounded bg-primary px-2 text-[10px]"><FaceDot :tone="1" class="size-5" />آرش<AppIcon name="chevron-down" :size="10" /></p>
  </div>
</template>
