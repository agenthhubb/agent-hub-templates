<script setup lang="ts">
import AppIcon from '@/components/ui/AppIcon.vue'
/** Drawn stand-in for a photo: a window of the customer's site with a chat bubble over it. */
defineProps<{ icon: string; color?: string; image?: string; compact?: boolean }>()
</script>

<template>
  <img v-if="image" :src="image" alt="" class="size-full object-cover" />
  <div v-else class="art relative size-full overflow-hidden" :style="{ '--c': color || 'var(--theme-primary)' }" aria-hidden="true">
    <div class="paper-dots-light absolute inset-0 opacity-70" />
    <div class="absolute start-[12%] top-[18%] h-full w-[62%] rounded-t-lg bg-white shadow-xl">
      <div class="flex gap-1 border-b border-black/5 p-2"><i v-for="n in 3" :key="n" class="size-1.5 rounded-full bg-black/15" /></div>
      <div class="grid grid-cols-3 gap-2 p-3">
        <i class="col-span-3 h-2 w-2/3 rounded bg-black/12" /><i v-for="n in 6" :key="n" class="aspect-4/3 rounded bg-black/6" />
      </div>
    </div>
    <div class="absolute end-[9%] bottom-[14%] w-[36%] rounded-lg rounded-be-none bg-white p-2.5 shadow-2xl">
      <i class="block h-1.5 w-4/5 rounded bg-black/15" /><i class="mt-1.5 block h-1.5 w-3/5 rounded bg-black/10" />
    </div>
    <span class="tile absolute end-[12%] top-[14%] grid place-items-center rounded-xl text-white shadow-lg" :class="compact ? 'size-8' : 'size-14'"><AppIcon :name="icon" :size="compact ? 17 : 28" :stroke="1.8" /></span>
  </div>
</template>

<style scoped>
.art { background: linear-gradient(140deg, color-mix(in srgb, var(--c) 34%, #fff), color-mix(in srgb, var(--c) 72%, #fff)); }
.tile { background: var(--c); }
</style>
