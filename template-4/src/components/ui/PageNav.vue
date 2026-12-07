<script setup lang="ts">
import { toFaDigits } from '@templates/core'
import { computed } from 'vue'

/** Numbered pages (1 … n), red when current. Long ranges collapse around the current page. */
const props = defineProps<{ pages: number; label?: string }>()
const page = defineModel<number>({ required: true })

const items = computed<Array<number | '…'>>(() => {
  const n = props.pages
  if (n <= 7) return Array.from({ length: n }, (_, i) => i + 1)
  const c = page.value
  const set = new Set([1, n, c - 1, c, c + 1].filter((p) => p >= 1 && p <= n))
  const sorted = [...set].sort((a, b) => a - b)
  const out: Array<number | '…'> = []
  sorted.forEach((p, i) => {
    if (i && p - sorted[i - 1]! > 1) out.push('…')
    out.push(p)
  })
  return out
})
</script>

<template>
  <nav v-if="pages > 1" class="flex justify-center" :aria-label="label ?? 'صفحه‌ها'">
    <ul class="flex flex-wrap items-center gap-1.5">
      <li v-for="(item, i) in items" :key="i">
        <span v-if="item === '…'" class="grid size-10 place-items-center text-ink-muted md:size-11">…</span>
        <button
          v-else
          type="button"
          class="grid size-10 place-items-center rounded-chip text-[13px] font-bold transition md:size-11 md:text-[14px]"
          :class="item === page ? 'bg-primary text-on-primary shadow-[0_10px_24px_-10px_var(--color-primary)]' : 'bg-mist text-ink hover:bg-mist-strong'"
          :aria-current="item === page ? 'page' : undefined"
          :aria-label="`صفحه ${toFaDigits(item)}`"
          @click="page = item"
        >
          {{ toFaDigits(item) }}
        </button>
      </li>
    </ul>
  </nav>
</template>
