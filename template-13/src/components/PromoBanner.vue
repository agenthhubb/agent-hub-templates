<script setup lang="ts">
defineProps<{ title: string; text: string; to: string; tone?: 'mint' | 'sun' }>()
</script>

<template>
  <RouterLink :to="to" class="pop-shadow group relative flex min-h-28 items-center justify-between gap-6 overflow-hidden rounded-[1.75rem] px-6 py-6 md:px-10" :class="tone === 'sun' ? 'bg-gradient-to-l from-tint-b to-tint-b2 text-zinc-900' : 'bg-gradient-to-l from-tint-a to-tint-a2 text-zinc-900'">
    <div class="relative z-10">
      <p class="text-2xl font-black md:text-4xl" :class="tone === 'sun' ? 'text-tint-ink' : 'text-primary'">{{ title }}</p>
      <p class="mt-2 text-sm opacity-75">{{ text }}</p>
    </div>
    <div class="relative hidden h-full w-48 md:block">
      <span v-for="n in 5" :key="n" class="absolute rounded-full border-4 border-white/70 bg-white/40 transition duration-700 group-hover:-translate-y-2" :style="{ width: 20 + n * 10 + 'px', height: 20 + n * 10 + 'px', left: n * 26 + 'px', top: (n % 2) * 30 + 'px', transitionDelay: n * 60 + 'ms' }" />
    </div>
  </RouterLink>
</template>
