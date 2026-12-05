<script setup lang="ts">
import { isIranMobile, RichText, toFaDigits } from '@templates/core'
import { computed, reactive, ref } from 'vue'
import ChoiceCard from '@/components/form/ChoiceCard.vue'
import FormField from '@/components/form/FormField.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { BookingFormProps } from '.'

const props = defineProps<BookingFormProps>()

const weekday = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { weekday: 'long' })
const dayNum = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric' })
const monthName = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { month: 'long' })
const full = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { weekday: 'long', day: 'numeric', month: 'long' })

const today = new Date()
today.setHours(0, 0, 0, 0)
const dates = computed(() => {
  const list: Date[] = []
  for (let i = 1; list.length < props.days && i < props.days * 2; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    if (!props.closedWeekdays.map(Number).includes(d.getDay())) list.push(d)
  }
  return list
})

/** demo availability: a stable pseudo-random set of booked slots per day */
function isBooked(date: Date, slot: string) {
  const seed = date.getDate() * 31 + date.getMonth() * 7 + slot.charCodeAt(0) + slot.charCodeAt(1) * 3
  return seed % 4 === 0
}

const form = reactive({ type: props.examTypes[0]?.id ?? '', date: 0, slot: '', name: '', mobile: '' })
const errors = reactive<{ slot?: string; name?: string; mobile?: string }>({})
const booked = ref<string | null>(null)

const selectedDate = computed(() => dates.value[form.date])
const slotsFor = computed(() => props.slots.map((slot) => ({ slot, taken: !!selectedDate.value && isBooked(selectedDate.value, slot) })))

function pickDate(i: number) {
  form.date = i
  if (form.slot && slotsFor.value.find((s) => s.slot === form.slot)?.taken) form.slot = ''
}

function submit() {
  errors.slot = form.slot ? undefined : 'یک ساعت را انتخاب کنید.'
  errors.name = form.name.trim().length < 3 ? 'نام و نام خانوادگی را بنویسید.' : undefined
  errors.mobile = isIranMobile(form.mobile) ? undefined : 'شمارهٔ موبایل معتبر نیست.'
  if (errors.slot || errors.name || errors.mobile) return
  // A real store sends the booking to its calendar / CRM here.
  const type = props.examTypes.find((t) => t.id === form.type)?.title ?? ''
  booked.value = `${type} — ${full.format(selectedDate.value!)}، ساعت ${toFaDigits(form.slot)}`
}
</script>

<template>
  <section class="page-container">
    <div class="rounded-panel bg-surface p-6 shadow-card sm:p-10 xl:p-14">
      <div v-if="booked" class="mx-auto max-w-xl py-6 text-center" role="status">
        <span class="mx-auto grid size-20 place-items-center rounded-full bg-accent text-on-accent shadow-card"><AppIcon name="calendar" :size="36" /></span>
        <p class="mt-6 text-[22px] font-black md:text-[26px]">{{ successTitle }}</p>
        <p class="mt-4 rounded-control bg-tint-soft px-5 py-4 text-[15px] font-bold">{{ booked }}</p>
        <p class="mt-4 text-[14px] leading-[2] text-ink-muted">{{ successText }}</p>
        <button type="button" class="mt-6 text-[14px] font-bold text-accent hover:underline" @click="booked = null">رزرو نوبت دیگر</button>
      </div>

      <form v-else class="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] xl:gap-16" novalidate @submit.prevent="submit">
        <div>
          <RichText as="h2" :text="title" class="text-[22px] font-medium md:text-[28px]" />
          <p class="mt-3 text-[14px] leading-[2] text-ink-muted md:text-[15px]">{{ text }}</p>
          <fieldset class="mt-7">
            <legend class="mb-3 text-[14px] font-bold">نوع خدمت</legend>
            <div class="grid gap-3">
              <ChoiceCard v-for="t in examTypes" :key="t.id" v-model="form.type" name="exam-type" :value="t.id" :title="t.title" :text="t.text" :meta="t.price" />
            </div>
          </fieldset>
        </div>

        <div class="min-w-0">
          <fieldset>
            <legend class="mb-3 text-[14px] font-bold">روز مراجعه</legend>
            <div class="scrollbar-none -mx-1 flex gap-2.5 overflow-x-auto px-1 pt-1 pb-2" role="radiogroup">
              <button
                v-for="(d, i) in dates"
                :key="d.toISOString()"
                type="button"
                role="radio"
                :aria-checked="form.date === i"
                class="flex w-[78px] shrink-0 flex-col items-center gap-1 rounded-control py-3 transition"
                :class="form.date === i ? 'bg-primary text-on-primary shadow-card' : 'bg-tint-soft hover:bg-surface hover:outline-2 hover:outline-primary/40'"
                @click="pickDate(i)"
              >
                <span class="text-[12px]" :class="form.date === i ? '' : 'text-ink-muted'">{{ weekday.format(d) }}</span>
                <span class="text-[22px] leading-none font-black">{{ dayNum.format(d) }}</span>
                <span class="text-[11px]" :class="form.date === i ? '' : 'text-ink-muted'">{{ monthName.format(d) }}</span>
              </button>
            </div>
          </fieldset>

          <fieldset class="mt-6">
            <legend class="mb-3 text-[14px] font-bold">ساعت</legend>
            <div class="grid grid-cols-3 gap-2.5 sm:grid-cols-4" role="radiogroup">
              <button
                v-for="{ slot, taken } in slotsFor"
                :key="slot"
                type="button"
                role="radio"
                :aria-checked="form.slot === slot"
                :disabled="taken"
                class="h-12 rounded-control text-[15px] font-bold transition disabled:cursor-not-allowed disabled:line-through disabled:opacity-40"
                :class="form.slot === slot ? 'bg-primary text-on-primary shadow-card' : 'bg-tint-soft enabled:hover:bg-surface enabled:hover:outline-2 enabled:hover:outline-primary/40'"
                @click="form.slot = slot"
              >
                {{ toFaDigits(slot) }}
              </button>
            </div>
            <p v-if="errors.slot" class="mt-2 text-[12px] font-medium text-[#d93a40]">{{ errors.slot }}</p>
          </fieldset>

          <div class="mt-6 grid gap-4 sm:grid-cols-2">
            <FormField label="نام و نام خانوادگی" field-id="booking-name" :error="errors.name">
              <input id="booking-name" v-model="form.name" class="field-control" autocomplete="name" :aria-invalid="errors.name ? 'true' : undefined" />
            </FormField>
            <FormField label="شمارهٔ موبایل" field-id="booking-mobile" :error="errors.mobile">
              <input id="booking-mobile" v-model="form.mobile" class="field-control text-left" dir="ltr" inputmode="tel" autocomplete="tel" placeholder="09xx xxx xxxx" :aria-invalid="errors.mobile ? 'true' : undefined" />
            </FormField>
          </div>
          <button type="submit" class="mt-7 flex h-[52px] w-full items-center justify-center gap-2 rounded-control bg-primary text-[15px] font-bold text-on-primary transition hover:shadow-card">
            <AppIcon name="calendar" :size="20" /> {{ submitLabel }}
          </button>
        </div>
      </form>
    </div>
  </section>
</template>
