<script setup lang="ts">
import { SmartLink, toFaDigits } from '@templates/core'
import { computed } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import CountryFlag from '@/components/ui/CountryFlag.vue'
import PhotoBox from '@/components/ui/PhotoBox.vue'
import { useClearQuery, useQueryFilter } from '@/composables/useQueryFilter'
import { countryName, findCountry } from '@/content/countries'
import type { OfferListProps } from '.'

const props = defineProps<OfferListProps>()
const kind = useQueryFilter('kind')
const field = useQueryFilter('field')
const country = useQueryFilter('country')
const clear = useClearQuery()
const kinds = computed(() => [...new Set(props.items.map((o) => o.kind))])
const fields = computed(() => [...new Set(props.items.map((o) => o.field))])
const places = computed(() => [...new Set(props.items.map((o) => o.country))])
const results = computed(() => props.items.filter((o) => (!kind.value || o.kind === kind.value) && (!field.value || o.field === field.value) && (!country.value || o.country === country.value)))
const lines = (text: string) => (text ?? '').split('\n').map((l) => l.trim()).filter(Boolean)
</script>

<template>
  <section class="inner">
    <h1 class="text-[1.75rem] leading-[1.5] font-black md:text-[2.1rem]">{{ title }}</h1><p class="mt-2 max-w-xl leading-8 text-ink-muted">{{ text }}</p>
    <div class="mt-6 grid gap-3 rounded-box bg-mist p-4 md:grid-cols-[1fr_12rem_12rem]">
      <div class="flex flex-wrap items-end gap-2" role="group" aria-label="نوع فرصت"><button v-for="k in ['', ...kinds]" :key="k" type="button" class="h-12 rounded-btn border px-4 text-sm transition-colors" :class="kind === k ? 'border-primary bg-highlight font-bold text-gold-ink' : 'border-line bg-surface hover:border-primary'" :aria-pressed="kind === k" @click="kind = k">{{ k || 'همه' }}</button></div>
      <label class="text-sm font-bold">رشته یا حوزه<select v-model="field" class="field-control mt-1.5 font-normal"><option value="">همه</option><option v-for="f in fields" :key="f">{{ f }}</option></select></label>
      <label class="text-sm font-bold">کشور<select v-model="country" class="field-control mt-1.5 font-normal"><option value="">همه</option><option v-for="p in places" :key="p" :value="p">{{ countryName(p) }}</option></select></label>
    </div>
    <p class="mt-6 text-sm text-ink-muted" role="status">{{ toFaDigits(results.length) }} فرصت</p>
    <ul v-if="results.length" class="mt-3 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <li v-for="o in results" :key="o.title" class="flex flex-col overflow-hidden rounded-card border border-line-soft bg-surface">
        <PhotoBox :src="o.image" class="h-44" />
        <div class="flex flex-1 flex-col p-4">
          <p class="flex items-center gap-2 text-xs"><CountryFlag :code="findCountry(o.country)?.flag ?? ''" :size="20" /><b>{{ countryName(o.country) }}</b><span class="text-ink-muted">{{ o.kind }}، {{ o.field }}</span></p>
          <h2 class="mt-2.5 text-[1.0625rem] leading-8 font-extrabold">{{ o.title }}</h2>
          <ul class="mt-2 mb-4 flex-1 text-sm leading-7 text-ink-muted"><li v-for="p in lines(o.points)" :key="p" class="flex items-start gap-2"><AppIcon name="check" :size="16" :stroke="2.6" class="mt-1.5 text-gold-ink" />{{ p }}</li></ul>
          <div class="flex items-center justify-between gap-3 border-t border-line-soft pt-3 text-sm"><span class="text-ink-muted">مهلت: <b class="text-ink">{{ o.deadline }}</b></span><SmartLink :to="o.href" class="group inline-flex min-h-11 items-center gap-1.5 font-bold text-gold-ink" :aria-label="`${buttonLabel} ${o.title}`">{{ buttonLabel }}<AppIcon name="arrow-left" :size="17" class="transition-transform group-hover:-translate-x-1" /></SmartLink></div>
        </div>
      </li>
    </ul>
    <div v-else class="mt-3 rounded-box border border-dashed border-line px-4 py-14 text-center"><p class="font-bold">فرصتی با این ترکیب باز نیست.</p><button type="button" class="mt-3 h-11 px-4 font-bold text-gold-ink hover:underline" @click="clear">نمایش همهٔ فرصت‌ها</button></div>
  </section>
</template>
