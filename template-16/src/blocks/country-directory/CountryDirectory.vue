<script setup lang="ts">
import { formatPrice, toFaDigits } from '@templates/core'
import { computed, ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import CountryFlag from '@/components/ui/CountryFlag.vue'
import { useClearQuery, useQueryFilter } from '@/composables/useQueryFilter'
import { countries } from '@/content/countries'
import type { CountryDirectoryProps } from '.'

defineProps<CountryDirectoryProps>()
const query = ref('')
const continent = useQueryFilter('continent')
const language = useQueryFilter('language')
const tag = useQueryFilter('tag')
const clearQuery = useClearQuery()
const continents = [...new Set(countries.map((c) => c.continent))]
const languages = [...new Set(countries.map((c) => c.language))]
const tags = [{ value: 'محبوب', label: 'پرطرفدار' }, { value: 'ارزان', label: 'کم‌هزینه' }, { value: 'سریع', label: 'پروندهٔ سریع' }]
const clean = (t: string) => t.replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[\u200c\s]+/g, '')
const results = computed(() =>
  countries.filter((c) => (!query.value.trim() || clean(c.name).includes(clean(query.value))) && (!continent.value || c.continent === continent.value) && (!language.value || c.language === language.value) && (!tag.value || c.tags.includes(tag.value))),
)
const active = computed(() => !!(query.value.trim() || continent.value || language.value || tag.value))
function clear() {
  query.value = ''
  clearQuery()
}
</script>

<template>
  <section class="inner">
    <div class="flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div><h1 class="text-[1.75rem] leading-[1.5] font-black md:text-[2.1rem]">{{ title }}</h1><p class="mt-2 max-w-xl leading-8 text-ink-muted">{{ text }}</p></div>
      <label class="relative block w-full md:w-80"><span class="sr-only">{{ placeholder }}</span><AppIcon name="search" class="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-ink-muted" /><input v-model="query" type="search" class="field-control ps-12" :placeholder="placeholder" autocomplete="off" /></label>
    </div>
    <div class="mt-6 grid gap-3 rounded-box bg-mist p-4 sm:grid-cols-2 lg:grid-cols-[11rem_11rem_1fr_auto] lg:items-end">
      <label class="text-sm font-bold">قاره<select v-model="continent" class="field-control mt-1.5 font-normal"><option value="">همه</option><option v-for="c in continents" :key="c">{{ c }}</option></select></label>
      <label class="text-sm font-bold">زبان<select v-model="language" class="field-control mt-1.5 font-normal"><option value="">همه</option><option v-for="l in languages" :key="l">{{ l }}</option></select></label>
      <div class="flex flex-wrap gap-2 sm:col-span-2 lg:col-span-1 lg:ps-3" role="group" aria-label="ویژگی"><button v-for="t in tags" :key="t.value" type="button" class="h-12 rounded-btn border px-4 text-sm transition-colors" :class="tag === t.value ? 'border-primary bg-highlight font-bold text-gold-ink' : 'border-line bg-surface hover:border-primary'" :aria-pressed="tag === t.value" @click="tag = tag === t.value ? '' : t.value">{{ t.label }}</button></div>
      <button type="button" class="flex h-12 items-center justify-center gap-1.5 rounded-btn px-3 text-sm font-bold transition disabled:opacity-40" :disabled="!active" @click="clear"><AppIcon name="close" :size="17" />پاک کردن</button>
    </div>
    <p class="mt-6 text-sm text-ink-muted" role="status">{{ toFaDigits(results.length) }} کشور</p>
    <ul v-if="results.length" class="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <li v-for="c in results" :key="c.slug"><RouterLink :to="`/countries/${c.slug}`" class="group block h-full rounded-card border border-line-soft p-4 transition-[border-color,box-shadow] hover:border-gold-line hover:shadow-card"><span class="flex items-center gap-3"><CountryFlag :code="c.flag" :size="38" /><span class="flex-1 text-[1.0625rem] font-extrabold">{{ c.name }}</span><AppIcon name="arrow-left" :size="18" class="text-gold-ink transition-transform group-hover:-translate-x-1" /></span><span class="mt-3 flex justify-between border-t border-line-soft pt-3 text-xs text-ink-muted"><span>زندگی ماهانه</span><b class="text-ink">{{ formatPrice(c.living) }} یورو</b></span><span class="mt-1.5 flex justify-between text-xs text-ink-muted"><span>زمان معمول پرونده</span><b class="text-ink">{{ toFaDigits(c.months) }} ماه</b></span></RouterLink></li>
    </ul>
    <div v-else class="mt-3 rounded-box border border-dashed border-line px-4 py-14 text-center"><p class="font-bold">با این فیلترها کشوری نداریم.</p><button type="button" class="mt-3 h-11 px-4 font-bold text-gold-ink hover:underline" @click="clear">نمایش همهٔ کشورها</button></div>
  </section>
</template>
