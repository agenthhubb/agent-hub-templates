<script setup lang="ts">
import { toFaDigits, toLatinDigits, useCatalog } from '@templates/core'
import { computed } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import PhotoBox from '@/components/ui/PhotoBox.vue'
import { useCurrentCountry } from '@/composables/useCurrentCountry'
import { buildGuide } from '@/content/guide'
import type { CountryGuideProps } from '.'

const props = defineProps<CountryGuideProps>()
const catalog = useCatalog()
const { country, path } = useCurrentCountry(() => props.country)
const guide = computed(() => country.value && buildGuide(country.value, path.value))
const topic = { study: 'تحصیل', work: 'کار', invest: 'سرمایه‌گذاری' }
const reads = computed(() => [...catalog.value.posts].sort((a, b) => Number(!!b.tags?.includes(topic[path.value])) - Number(!!a.tags?.includes(topic[path.value]))).slice(0, 3))
const shortcuts = [{ icon: 'target', label: 'ارزیابی اولیه', href: '/assessment' }, { icon: 'trophy', label: 'پرونده‌های موفق', href: '/cases' }, { icon: 'briefcase', label: 'فرصت‌های باز', href: '/offers' }, { icon: 'globe', label: 'کشورهای دیگر', href: '/countries' }]
</script>

<template>
  <section v-if="guide" class="inner grid gap-x-12 gap-y-12 lg:grid-cols-[1fr_19rem]">
    <article>
      <p v-if="note" class="flex items-start gap-3 rounded-card border border-gold-line bg-highlight p-4 text-sm leading-7"><AppIcon name="alert" :size="20" class="mt-1 text-gold-ink" />{{ note }}</p>
      <section v-for="s in guide.sections" :id="s.id" :key="s.id" class="mt-10 scroll-mt-32">
        <h2 class="text-[1.375rem] font-extrabold">{{ s.title }}</h2>
        <p v-if="s.text" class="mt-3 leading-9">{{ s.text }}</p>
        <ul v-if="s.list" class="mt-4 grid gap-2.5"><li v-for="l in s.list" :key="l" class="flex items-start gap-2.5 leading-7"><AppIcon name="check" :size="18" :stroke="2.6" class="mt-1 text-gold-ink" />{{ l }}</li></ul>
        <table v-if="s.rows" class="mt-4 w-full text-start"><tbody><tr v-for="(r, i) in s.rows" :key="r[0]" :class="i === s.rows.length - 1 ? 'border-t-2 border-ink font-extrabold' : 'border-b border-line-soft'"><th scope="row" class="py-3.5 text-start" :class="i !== s.rows.length - 1 && 'font-normal text-ink-muted'">{{ r[0] }}</th><td class="py-3.5 text-end font-bold">{{ r[1] }}</td></tr></tbody></table>
        <ol v-if="s.steps" class="mt-5"><li v-for="(st, i) in s.steps" :key="st[0]" class="relative flex gap-4 pb-7 last:pb-0 not-last:before:absolute not-last:before:start-[1.1875rem] not-last:before:top-10 not-last:before:bottom-0 not-last:before:border-s-2 not-last:before:border-dashed not-last:before:border-gold-line"><span class="grid size-10 shrink-0 place-items-center rounded-full border-2 border-primary font-black">{{ toFaDigits(i + 1) }}</span><div class="pt-1.5"><h3 class="font-extrabold">{{ st[0] }}</h3><p class="mt-1 leading-7 text-ink-muted">{{ st[1] }}</p></div></li></ol>
      </section>
    </article>
    <aside class="flex flex-col gap-5 self-start lg:sticky lg:top-[calc(var(--header-h)+1.25rem)]">
      <nav class="rounded-box border border-line-soft p-5 max-lg:hidden" aria-label="بخش‌های این صفحه"><p class="mb-2 font-extrabold">در این صفحه</p><ul><li v-for="s in guide.sections" :key="s.id"><a :href="`#${s.id}`" class="block border-s-2 border-line-soft py-2 ps-3 text-sm transition-colors hover:border-primary hover:text-gold-ink">{{ s.title }}</a></li></ul></nav>
      <a :href="`tel:${toLatinDigits(phone).replace(/[^\d+]/g, '')}`" class="on-dark flex items-center gap-3.5 rounded-box bg-accent p-4 text-on-accent transition-[filter] hover:brightness-110"><AppIcon name="phone" :size="26" class="text-primary" /><span><b class="block text-lg" dir="ltr">{{ phone }}</b><small class="text-on-accent/75">{{ phoneNote }}</small></span></a>
      <ul class="grid grid-cols-2 gap-3"><li v-for="q in shortcuts" :key="q.label"><RouterLink :to="q.href" class="flex h-24 flex-col items-center justify-center gap-2 rounded-box bg-mist text-sm font-bold transition-colors hover:bg-highlight"><AppIcon :name="q.icon" :size="24" class="text-gold-ink" />{{ q.label }}</RouterLink></li></ul>
      <div class="rounded-box border border-line-soft p-5"><p class="mb-3 font-extrabold">خواندنی‌های مرتبط</p><ul class="grid gap-4"><li v-for="p in reads" :key="p.id"><RouterLink :to="`/mag/${p.slug}`" class="group flex items-center gap-3"><PhotoBox :src="p.cover" class="size-16 shrink-0 rounded-btn" /><span class="line-clamp-2 text-sm leading-6 font-bold group-hover:text-gold-ink">{{ p.title }}</span></RouterLink></li></ul></div>
    </aside>
  </section>
</template>
