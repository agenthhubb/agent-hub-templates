<script setup lang="ts">
import { computed, ref } from 'vue'
import { useSite } from '../context'
import type { ThemeColors } from '../types'

/**
 * Dev-only theme playground (shown in `bun dev`, or with `?theme` in a build).
 * It edits `site.theme` exactly the way the builder's settings panel will.
 */
const { site, themes, theme, setTheme } = useSite()
const open = ref(false)
const copied = ref(false)

const colorKeys: Array<{ key: keyof ThemeColors; label: string }> = [
  { key: 'primary', label: 'اصلی' },
  { key: 'onPrimary', label: 'متن روی اصلی' },
  { key: 'accent', label: 'تاکیدی' },
  { key: 'ink', label: 'متن' },
  { key: 'inkMuted', label: 'متن کم‌رنگ' },
  { key: 'canvas', label: 'پس‌زمینه' },
  { key: 'surface', label: 'کارت' },
  { key: 'highlight', label: 'تزئینی' },
]

const preset = computed(() => site.theme.preset)

function choosePreset(id: string) {
  setTheme({ preset: id })
}

function setColor(key: keyof ThemeColors, value: string) {
  const overrides = site.theme.overrides ?? {}
  setTheme({ ...site.theme, overrides: { ...overrides, colors: { ...(overrides.colors ?? {}), [key]: value } } })
}

function setNumber(key: 'radius' | 'tint', value: number) {
  setTheme({ ...site.theme, overrides: { ...(site.theme.overrides ?? {}), [key]: value } })
}

function reset() {
  setTheme({ preset: site.theme.preset })
}

async function copy() {
  await navigator.clipboard.writeText(JSON.stringify(site.theme, null, 2))
  copied.value = true
  setTimeout(() => (copied.value = false), 1200)
}
</script>

<template>
  <div class="theme-panel fixed bottom-4 left-4 z-[100] font-sans text-[13px] text-neutral-800" dir="rtl">
    <button
      type="button"
      class="flex size-12 items-center justify-center rounded-full bg-neutral-900 text-white shadow-lg ring-4 ring-white/70 transition hover:scale-105"
      :aria-expanded="open"
      aria-label="تنظیمات پوسته"
      @click="open = !open"
    >
      <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
        <path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.8 1.6-1.6 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5C21 6.6 17 3 12 3Z" />
        <circle cx="7.5" cy="11.5" r="1" fill="currentColor" />
        <circle cx="10" cy="7.5" r="1" fill="currentColor" />
        <circle cx="14.5" cy="7.5" r="1" fill="currentColor" />
      </svg>
    </button>

    <div
      v-if="open"
      class="absolute bottom-14 left-0 w-72 space-y-4 rounded-2xl bg-white p-4 shadow-2xl ring-1 ring-black/5"
    >
      <div class="flex items-center justify-between">
        <p class="font-bold">پوسته</p>
        <div class="flex gap-1">
          <button type="button" class="rounded-lg px-2 py-1 hover:bg-neutral-100" @click="reset">بازنشانی</button>
          <button type="button" class="rounded-lg px-2 py-1 hover:bg-neutral-100" @click="copy">
            {{ copied ? 'کپی شد' : 'کپی JSON' }}
          </button>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-2">
        <button
          v-for="t in themes"
          :key="t.id"
          type="button"
          class="flex items-center gap-2 rounded-xl border p-2 text-start transition"
          :class="preset === t.id ? 'border-neutral-900' : 'border-neutral-200 hover:border-neutral-400'"
          @click="choosePreset(t.id)"
        >
          <span class="flex -space-x-1.5 space-x-reverse">
            <span class="size-4 rounded-full ring-2 ring-white" :style="{ background: t.colors.primary }" />
            <span class="size-4 rounded-full ring-2 ring-white" :style="{ background: t.colors.accent }" />
            <span class="size-4 rounded-full ring-2 ring-white" :style="{ background: t.colors.canvas }" />
          </span>
          <span class="truncate">{{ t.label }}</span>
        </button>
      </div>

      <div class="grid grid-cols-2 gap-x-3 gap-y-2">
        <label v-for="c in colorKeys" :key="c.key" class="flex items-center justify-between gap-2">
          <span class="truncate text-neutral-600">{{ c.label }}</span>
          <input
            type="color"
            class="h-7 w-9 cursor-pointer rounded border border-neutral-200 bg-transparent"
            :value="theme.colors[c.key]"
            @input="setColor(c.key, ($event.target as HTMLInputElement).value)"
          />
        </label>
      </div>

      <label class="block space-y-1">
        <span class="flex justify-between text-neutral-600"><span>گردی گوشه‌ها</span><span dir="ltr">{{ theme.radius.toFixed(2) }}×</span></span>
        <input
          type="range"
          min="0"
          max="1.6"
          step="0.05"
          class="w-full accent-neutral-900"
          :value="theme.radius"
          @input="setNumber('radius', Number(($event.target as HTMLInputElement).value))"
        />
      </label>

      <label class="block space-y-1">
        <span class="flex justify-between text-neutral-600"><span>شدت رنگ پس‌زمینه</span><span dir="ltr">{{ theme.tint ?? 19 }}%</span></span>
        <input
          type="range"
          min="0"
          max="40"
          step="1"
          class="w-full accent-neutral-900"
          :value="theme.tint ?? 19"
          @input="setNumber('tint', Number(($event.target as HTMLInputElement).value))"
        />
      </label>
    </div>
  </div>
</template>
