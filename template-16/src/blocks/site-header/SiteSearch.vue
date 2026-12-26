<script setup lang="ts">
import { useCatalog } from '@templates/core'
import { computed, ref, watch } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import CountryFlag from '@/components/ui/CountryFlag.vue'
import ModalLayer from '@/components/ui/ModalLayer.vue'
import { countries } from '@/content/countries'
import { offers } from '@/content/offers'

const props = defineProps<{ open: boolean; placeholder: string }>()
const emit = defineEmits<{ close: [] }>()
const catalog = useCatalog()
const query = ref('')
watch(() => props.open, (open) => { if (open) query.value = '' })

/** ي/ك, half-spaces and spaces are the usual reasons a Persian search finds nothing */
const clean = (text: string) => text.replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[\u200c\s]+/g, '')
const results = computed(() => {
  const words = query.value.trim().split(/\s+/).map(clean).filter(Boolean)
  if (!words.length) return []
  const has = (...texts: Array<string | undefined>) => { const all = clean(texts.join(' ')); return words.every((w) => all.includes(w)) }
  return [
    ...countries.filter((c) => has('کشور تحصیل کار سرمایه‌گذاری ویزا مهاجرت', c.name, c.continent)).map((c) => ({ kind: 'کشور', title: c.name, flag: c.flag, to: `/countries/${c.slug}` })),
    ...catalog.value.posts.filter((p) => has(p.title, p.excerpt, p.tags?.join(' '))).map((p) => ({ kind: 'مقاله', title: p.title, flag: '', to: `/mag/${p.slug}` })),
    ...offers.filter((o) => has(o.title, o.kind, o.field)).map((o) => ({ kind: 'فرصت', title: o.title, flag: '', to: '/offers' })),
  ].slice(0, 7)
})
const suggestions = ['آلمان', 'تمکن مالی', 'ویزای کار', 'ثبت شرکت']
</script>

<template>
  <ModalLayer :open="open" label="جست‌وجو در سایت" align="top" @close="emit('close')">
    <div class="w-full max-w-3xl">
      <form class="flex items-center gap-2 rounded-card bg-surface p-2 ps-4 text-ink shadow-float" role="search" @submit.prevent>
        <AppIcon name="search" :size="22" class="text-ink-muted" />
        <input v-model="query" data-autofocus type="search" class="h-12 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-ink-muted" :placeholder="placeholder" aria-label="جست‌وجو" autocomplete="off" />
        <button type="button" class="grid size-11 shrink-0 place-items-center rounded-btn text-ink-muted hover:bg-mist" aria-label="بستن جست‌وجو" @click="emit('close')"><AppIcon name="close" /></button>
      </form>
      <div class="mt-3 rounded-card bg-surface p-2 text-ink shadow-float" aria-live="polite">
        <ul v-if="results.length">
          <li v-for="r in results" :key="r.kind + r.title">
            <RouterLink :to="r.to" class="flex items-center gap-3 rounded-btn px-3 py-3 hover:bg-mist" @click="emit('close')">
              <CountryFlag v-if="r.flag" :code="r.flag" :size="24" /><AppIcon v-else :name="r.kind === 'مقاله' ? 'news' : 'briefcase'" class="text-gold-ink" />
              <span class="min-w-0 flex-1 truncate font-medium">{{ r.title }}</span><span class="text-xs text-ink-muted">{{ r.kind }}</span>
            </RouterLink>
          </li>
        </ul>
        <p v-else-if="query.trim()" class="px-3 py-5 text-center text-ink-muted">برای «{{ query }}» چیزی پیدا نشد. واژهٔ کوتاه‌تری را امتحان کنید.</p>
        <div v-else class="flex flex-wrap items-center gap-2 p-2"><span class="ms-1 text-sm text-ink-muted">پیشنهاد:</span><button v-for="s in suggestions" :key="s" type="button" class="rounded-btn border border-line px-3 py-1.5 text-sm hover:border-primary" @click="query = s">{{ s }}</button></div>
      </div>
    </div>
  </ModalLayer>
</template>
