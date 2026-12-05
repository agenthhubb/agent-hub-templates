<script setup lang="ts">
/** wavy-edged sticker ("اتمام موجودی!") */
withDefaults(defineProps<{ lines?: [string, string] }>(), { lines: () => ['اتـــمام', 'موجودی!'] })

const bumps = 12
const c = 48
const inner = 41
const outer = 49
let d = ''
for (let i = 0; i < bumps; i++) {
  const a0 = (i / bumps) * Math.PI * 2
  const a1 = ((i + 0.5) / bumps) * Math.PI * 2
  const a2 = ((i + 1) / bumps) * Math.PI * 2
  const p = (a: number, r: number) => `${(c + Math.cos(a) * r).toFixed(2)} ${(c + Math.sin(a) * r).toFixed(2)}`
  d += `${i === 0 ? `M${p(a0, inner)}` : ''}Q${p(a1, outer + 4)} ${p(a2, inner)}`
}
const path = `${d}Z`
</script>

<template>
  <div class="pointer-events-none grid size-[76px] place-items-center md:size-[95px]">
    <svg viewBox="0 0 96 96" class="absolute inset-0 size-full text-primary drop-shadow-[0_6px_10px_rgb(0_0_0/0.08)]" aria-hidden="true">
      <path :d="path" fill="currentColor" />
    </svg>
    <p class="relative -rotate-[22deg] text-center text-[10.5px] leading-[1.55] font-black text-on-primary md:text-[12.5px]">
      {{ lines[0] }}<br />{{ lines[1] }}
    </p>
  </div>
</template>
