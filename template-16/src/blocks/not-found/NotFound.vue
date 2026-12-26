<script setup lang="ts">
import { useDocumentTitle } from '@templates/core'
import BtnLink from '@/components/ui/BtnLink.vue'
import type { NotFoundProps } from '.'
defineProps<NotFoundProps>()
// an unknown address keeps the site's own title otherwise
useDocumentTitle(() => 'صفحه پیدا نشد')
</script>

<template>
  <section class="inner flex flex-col items-center py-6 text-center">
    <!-- a boarding pass with no destination -->
    <div class="flex w-full max-w-md -rotate-2 overflow-hidden rounded-box border border-line bg-surface text-start shadow-card" aria-hidden="true">
      <div class="flex-1 p-5"><div class="flex justify-between text-xs text-ink-muted"><span>کارت پرواز</span><span>گیت: ؟</span></div><p class="mt-3 text-[4.25rem] leading-none font-black text-ink">۴۰۴</p><div class="mt-4 flex items-center gap-2 text-sm font-bold"><span>اینجا</span><i class="flex-1 border-t-2 border-dashed border-gold-line" /><svg viewBox="0 0 34 20" class="w-7 -scale-x-100 text-primary"><path d="m2 4 30 7-13 1-4 7-3-8L3 9l6-2Z" fill="currentColor" /></svg><i class="flex-1 border-t-2 border-dashed border-gold-line" /><span class="text-ink-muted">نامعلوم</span></div></div>
      <div class="flex w-24 flex-col items-center justify-center gap-0 border-s-2 border-dashed border-line bg-primary p-3"><i v-for="(h, i) in [6, 3, 8, 3, 5, 9, 3, 6, 4, 8, 3, 5]" :key="i" class="block w-12 bg-on-primary" :style="{ height: `${h / 2}px`, marginBottom: '4px' }" /></div>
    </div>
    <h1 class="mt-10 text-balance text-2xl font-black md:text-3xl">{{ title }}</h1><p class="mt-3 max-w-md leading-8 text-ink-muted">{{ text }}</p><BtnLink :to="buttonHref" :label="buttonLabel" class="mt-7" />
  </section>
</template>
