<script setup lang="ts">
/**
 * The store's logo image, or the built-in mark: a two-tone pine whose roots are
 * circuit traces, with the store name under it. `light` for dark backgrounds.
 */
withDefaults(defineProps<{ src?: string; name: string; tone?: 'brand' | 'light'; size?: 'md' | 'sm' }>(), { src: undefined, tone: 'brand', size: 'md' })
</script>

<template>
  <img v-if="src" :src="src" :alt="name" :class="size === 'md' ? 'h-12 w-auto md:h-[62px]' : 'h-10 w-auto'" />
  <span v-else class="inline-flex flex-col items-center leading-none" :class="tone === 'brand' ? 'text-heading' : 'text-white'">
    <svg viewBox="0 0 48 40" :class="size === 'md' ? 'h-[30px] md:h-[40px]' : 'h-[26px]'" class="w-auto" aria-hidden="true">
      <g class="text-[#0e7a43]" :class="tone === 'light' && 'text-[#7fe0a6]'" fill="currentColor">
        <path d="M24 1.5 16.8 10.4 24 8.6Z M24 7.4 13.6 18.4 24 15.8Z M24 13.6 10.4 25.8 24 22.6Z" />
      </g>
      <g class="text-[#2fc56c]" :class="tone === 'light' && 'text-[#c4f5d6]'" fill="currentColor">
        <path d="M24 1.5 31.2 10.4 24 8.6Z M24 7.4 34.4 18.4 24 15.8Z M24 13.6 37.6 25.8 24 22.6Z" />
      </g>
      <g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M24 22.6V37M24 27.4h-4.6L16 30.8v3.4M24 27.4h4.6l3.4 3.4v3.4M24 30.8h-9.2l-3 2.6M24 30.8h9.2l3 2.6" />
      </g>
      <g fill="currentColor"><circle cx="16" cy="35.6" r="1.7" /><circle cx="32" cy="35.6" r="1.7" /><circle cx="10.8" cy="34.4" r="1.7" /><circle cx="37.2" cy="34.4" r="1.7" /><circle cx="24" cy="38.2" r="1.7" /></g>
    </svg>
    <span class="font-black tracking-[-0.02em] whitespace-nowrap" :class="size === 'md' ? '-mt-0.5 text-[17px] md:text-[21px]' : 'text-[15px]'">{{ name }}</span>
  </span>
</template>
