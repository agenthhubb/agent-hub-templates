<script setup lang="ts">
/**
 * The store's logo image, or the built-in mark: a rounded green cross with two
 * leaves at its heart, the store name beside it and a Latin line under the name.
 * `light` for dark backgrounds.
 */
withDefaults(defineProps<{ src?: string; name: string; latin?: string; tone?: 'brand' | 'light'; size?: 'md' | 'sm' }>(), {
  src: undefined,
  latin: '',
  tone: 'brand',
  size: 'md',
})
</script>

<template>
  <img v-if="src" :src="src" :alt="name" :class="size === 'md' ? 'h-11 w-auto md:h-[52px]' : 'h-10 w-auto'" />
  <span v-else class="inline-flex items-center gap-2.5 leading-none" :class="size === 'md' && 'md:gap-3'">
    <svg viewBox="0 0 64 64" :class="size === 'md' ? 'size-10 md:size-[50px]' : 'size-9'" class="shrink-0" aria-hidden="true">
      <path
        d="M24 6h16a4 4 0 0 1 4 4v10h10a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H44v10a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4V44H10a4 4 0 0 1-4-4V24a4 4 0 0 1 4-4h10V10a4 4 0 0 1 4-4Z"
        :style="{ fill: tone === 'light' ? '#ffffff' : 'var(--theme-primary)' }"
      />
      <path d="M31 47c-10-2-13.5-11-11-20 8 1 13.5 7 13 16" :style="{ fill: tone === 'light' ? 'var(--theme-primary)' : 'var(--theme-highlight)' }" />
      <path d="M33 45c1-10 8-16.5 17-17.5-1 10-8 15.5-17 17.5Z" :style="{ fill: tone === 'light' ? 'var(--theme-highlight)' : 'var(--theme-surface)' }" />
    </svg>
    <span class="flex flex-col gap-1.5" :class="tone === 'brand' ? 'text-heading' : 'text-white'">
      <span class="font-black tracking-[-0.01em] whitespace-nowrap" :class="size === 'md' ? 'text-[16px] md:text-[19px]' : 'text-[15px]'">{{ name }}</span>
      <span v-if="latin" dir="ltr" class="latin-digits text-end font-light whitespace-nowrap" :class="[size === 'md' ? 'text-[11px] md:text-[12.5px]' : 'text-[10.5px]', tone === 'brand' ? 'text-ink-muted' : 'text-white/70']">{{ latin }}</span>
    </span>
  </span>
</template>
