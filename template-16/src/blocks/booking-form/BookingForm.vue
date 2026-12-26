<script setup lang="ts">
import { formatDayMonth, iranProvinces, isIranMobile, toFaDigits } from '@templates/core'
import { computed, nextTick, reactive, ref } from 'vue'
import { answerText, dropAnswers, loadAnswers, questionsFor } from '@/blocks/assessment-form/questions'
import FormField from '@/components/form/FormField.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import PhotoBox from '@/components/ui/PhotoBox.vue'
import type { BookingFormProps } from '.'

const props = defineProps<BookingFormProps>()
const form = reactive({ kind: 0, day: '', hour: '', name: '', phone: '', province: '', note: '' })
const errors = reactive<Record<string, string>>({})
const sent = ref(false)
const done = ref<HTMLElement | null>(null)

const weekday = new Intl.DateTimeFormat('fa-IR', { weekday: 'long' })
/** the next open days, from tomorrow on, without Fridays */
const dates = computed(() => {
  const list: Array<{ id: string; week: string; date: string }> = []
  const d = new Date()
  d.setHours(12, 0, 0, 0)
  while (list.length < Math.min(14, Math.max(1, props.days))) {
    d.setDate(d.getDate() + 1)
    if (d.getDay() === 5) continue
    list.push({ id: d.toISOString().slice(0, 10), week: weekday.format(d), date: formatDayMonth(d.toISOString()) })
  }
  return list
})
const slots = computed(() => props.hours.split(/[,،]/).map((h) => h.trim()).filter(Boolean))
/** Sample availability: a real site asks its calendar. The same day always shows the same gaps. */
const taken = (day: string, i: number) => !!day && (Number(day.slice(-2)) * 7 + i * 5) % 4 === 0
const chosen = computed(() => dates.value.find((d) => d.id === form.day))
const kind = computed(() => props.kinds[form.kind])

const sheet = ref(loadAnswers())
const sheetText = computed(() => {
  const a = sheet.value?.answers
  return a ? questionsFor(a).map((q) => answerText(q, a)).filter(Boolean).slice(0, 3).join('، ') : ''
})
function detach() {
  dropAnswers()
  sheet.value = null
}
function pickDay(id: string) {
  form.day = id
  errors.when = ''
  if (taken(id, slots.value.indexOf(form.hour))) form.hour = ''
}
async function submit() {
  errors.when = form.day && form.hour ? '' : form.day ? 'ساعت جلسه را انتخاب کنید.' : 'روز جلسه را انتخاب کنید.'
  errors.name = form.name.trim().length > 2 ? '' : 'نام و نام خانوادگی را بنویسید.'
  errors.phone = isIranMobile(form.phone) ? '' : 'شمارهٔ موبایل معتبر نیست (مثلاً ۰۹۱۲۳۴۵۶۷۸۹).'
  const first = ['when', 'name', 'phone'].find((k) => errors[k])
  await nextTick()
  if (first) return document.getElementById(first === 'when' ? 'booking-days' : `booking-${first}`)?.focus()
  // A real site posts the booking to its API here.
  sent.value = true
  await nextTick()
  done.value?.focus()
}
const described = (key: string) => (errors[key] ? { 'aria-invalid': 'true' as const, 'aria-describedby': `booking-${key}-error` } : {})
</script>

<template>
  <section class="inner grid gap-x-12 gap-y-10 lg:grid-cols-[1fr_21rem]">
    <div class="min-w-0">
      <h1 class="text-[1.75rem] leading-[1.5] font-black md:text-[2.1rem]">{{ title }}</h1>
      <div v-if="sent" ref="done" tabindex="-1" class="mt-7 rounded-box border border-gold-line bg-highlight p-7 outline-none" role="status">
        <p class="flex items-center gap-2.5 text-xl font-extrabold"><AppIcon name="calendar-check" :size="28" class="text-gold-ink" />{{ doneTitle }}</p><p class="mt-2 leading-8 text-ink-muted">{{ doneText }}</p>
        <dl class="mt-5 grid gap-x-8 gap-y-3 border-t border-gold-line pt-5 sm:grid-cols-2"><div class="flex justify-between"><dt class="text-ink-muted">جلسه</dt><dd class="font-bold">{{ kind?.title }}</dd></div><div class="flex justify-between"><dt class="text-ink-muted">زمان</dt><dd class="font-bold">{{ chosen?.week }} {{ chosen?.date }}، {{ form.hour }}</dd></div><div class="flex justify-between"><dt class="text-ink-muted">به نام</dt><dd class="font-bold">{{ form.name }}</dd></div><div class="flex justify-between"><dt class="text-ink-muted">هزینه</dt><dd class="font-bold">{{ kind?.price }}</dd></div></dl>
        <button type="button" class="mt-5 h-11 font-bold text-gold-ink hover:underline" @click="sent = false">تغییر زمان یا مشخصات</button>
      </div>
      <form v-else novalidate @submit.prevent="submit">
        <p class="mt-2 leading-8 text-ink-muted">{{ text }}</p>
        <fieldset class="mt-7"><legend class="mb-3 font-extrabold">نوع جلسه</legend><div class="grid gap-3 sm:grid-cols-3"><label v-for="(k, i) in kinds" :key="k.title" class="pick"><input v-model="form.kind" type="radio" name="kind" :value="i" class="sr-only" /><span class="flex h-full items-center gap-3 p-4"><AppIcon :name="k.icon" :size="26" class="text-gold-ink" /><span><b class="block">{{ k.title }}</b><small class="mt-1 block text-xs leading-5 text-ink-muted">{{ k.text }}، {{ k.price }}</small></span></span></label></div></fieldset>

        <fieldset class="mt-8"><legend class="mb-3 font-extrabold">روز</legend><div id="booking-days" tabindex="-1" class="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 outline-none"><label v-for="d in dates" :key="d.id" class="pick shrink-0"><input type="radio" name="day" :value="d.id" :checked="form.day === d.id" class="sr-only" @change="pickDay(d.id)" /><span class="grid w-26 justify-items-center py-3"><small class="text-xs text-ink-muted">{{ d.week }}</small><b class="mt-0.5 text-sm">{{ d.date }}</b></span></label></div></fieldset>
        <fieldset v-if="form.day" class="slots mt-6"><legend class="mb-3 font-extrabold">ساعت</legend><div class="grid grid-cols-3 gap-2 sm:grid-cols-6"><label v-for="(h, i) in slots" :key="h" class="pick" :class="taken(form.day, i) && 'is-off'"><input v-model="form.hour" type="radio" name="hour" :value="h" :disabled="taken(form.day, i)" class="sr-only" @change="errors.when = ''" /><span class="grid h-12 place-items-center text-sm font-bold">{{ h }}</span></label></div></fieldset>
        <p v-if="errors.when" class="mt-2 text-xs font-medium text-danger" role="alert">{{ errors.when }}</p>

        <div class="mt-8 grid gap-5 border-t border-line-soft pt-7 sm:grid-cols-2">
          <FormField label="نام و نام خانوادگی" field-id="booking-name" :error="errors.name"><input id="booking-name" v-model="form.name" class="field-control" autocomplete="name" v-bind="described('name')" /></FormField>
          <FormField label="موبایل" field-id="booking-phone" :error="errors.phone"><input id="booking-phone" v-model="form.phone" class="field-control text-left" dir="ltr" inputmode="tel" autocomplete="tel" placeholder="09xx xxx xxxx" v-bind="described('phone')" /></FormField>
          <FormField label="استان" field-id="booking-province" optional><select id="booking-province" v-model="form.province" class="field-control"><option value="">انتخاب کنید</option><option v-for="p in iranProvinces" :key="p">{{ p }}</option></select></FormField>
          <FormField label="موضوع جلسه" field-id="booking-note" optional><input id="booking-note" v-model="form.note" class="field-control" placeholder="مثلاً ارشد در آلمان" /></FormField>
        </div>
        <div v-if="sheetText" class="mt-5 flex items-center gap-3 rounded-btn border border-gold-line bg-highlight p-3 ps-4 text-sm"><AppIcon name="file-check" :size="22" class="text-gold-ink" /><p class="min-w-0 flex-1 leading-6"><b>برگهٔ ارزیابی پیوست است.</b> <span class="text-ink-muted">{{ sheetText }}…</span></p><button type="button" class="grid size-10 shrink-0 place-items-center rounded-btn hover:bg-surface" aria-label="حذف برگهٔ ارزیابی از درخواست" @click="detach"><AppIcon name="close" :size="18" /></button></div>
        <div class="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3"><button type="submit" class="flex h-13 items-center gap-2.5 rounded-btn bg-primary px-9 font-bold text-on-primary transition-[filter] hover:brightness-95"><AppIcon name="calendar" :size="21" />{{ buttonLabel }}</button><p v-if="chosen && form.hour" class="text-sm text-ink-muted">{{ kind?.title }}، {{ chosen.week }} {{ chosen.date }}، ساعت {{ toFaDigits(form.hour) }}</p></div>
      </form>
    </div>
    <aside class="self-start overflow-hidden rounded-box border border-line-soft"><PhotoBox :src="image" class="h-48" /><div class="p-5"><p class="font-extrabold">{{ sideTitle }}</p><ul class="mt-3 grid gap-2.5 text-sm leading-6"><li v-for="p in sidePoints" :key="p.text" class="flex items-start gap-2.5"><AppIcon name="check" :size="17" :stroke="2.6" class="mt-0.5 text-gold-ink" />{{ p.text }}</li></ul></div></aside>
  </section>
</template>

<style scoped>
/* keeps the visually hidden radio inside its card, or it widens the page */
.pick { position: relative; }
.pick > span { border: 1px solid var(--t16-line); border-radius: var(--radius-btn); cursor: pointer; transition: border-color 0.15s, background-color 0.15s; }
.pick:hover > span { border-color: var(--theme-primary); }
.pick :checked + span { border-color: var(--theme-primary); background: var(--theme-highlight); box-shadow: inset 0 0 0 1px var(--theme-primary); }
.pick:has(:focus-visible) > span { outline: 2px solid var(--t16-gold-ink); outline-offset: 2px; }
.pick.is-off > span { cursor: not-allowed; border-color: var(--t16-line-soft); color: var(--theme-ink-muted); opacity: 0.55; text-decoration: line-through; }
.slots { animation: t16-rise 0.25s ease-out; }
</style>
