<script setup lang="ts">
import { isIranMobile, RichText, SmartLink, toFaDigits, toLatinDigits } from '@templates/core'
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import SparkleStar from '@/components/decor/SparkleStar.vue'
import SwirlRings from '@/components/decor/SwirlRings.vue'
import ThemeDonut from '@/components/decor/ThemeDonut.vue'
import FormField from '@/components/form/FormField.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { AuthFormProps } from '.'

const props = defineProps<AuthFormProps>()

type Step = 'phone' | 'code' | 'done'
const step = ref<Step>('phone')
const phone = ref('')
const phoneError = ref('')
const digits = ref<string[]>([])
const codeError = ref('')
const seconds = ref(0)
const boxes = ref<HTMLInputElement[]>([])
let timer: ReturnType<typeof setInterval> | undefined

const length = computed(() => Math.min(6, Math.max(4, props.codeLength || 5)))
const normalizedPhone = computed(() => toLatinDigits(phone.value).replace(/[\s-]/g, '').replace(/^(\+98|0098)/, '0'))
const countdown = computed(() => {
  const m = Math.floor(seconds.value / 60)
  const s = seconds.value % 60
  return toFaDigits(`${m}:${String(s).padStart(2, '0')}`)
})

function startTimer() {
  clearInterval(timer)
  seconds.value = props.resendSeconds
  timer = setInterval(() => {
    seconds.value -= 1
    if (seconds.value <= 0) clearInterval(timer)
  }, 1000)
}
onBeforeUnmount(() => clearInterval(timer))

async function sendCode() {
  phoneError.value = isIranMobile(phone.value) ? '' : 'شمارهٔ موبایل معتبر نیست (مثلاً ۰۹۱۲۳۴۵۶۷۸۹).'
  if (phoneError.value) return
  // A real store calls its OTP endpoint here.
  digits.value = Array.from({ length: length.value }, () => '')
  boxes.value = []
  codeError.value = ''
  const resending = step.value === 'code'
  step.value = 'code'
  startTimer()
  if (resending) {
    await nextTick()
    boxes.value[0]?.focus()
  }
}

/** the step swap is animated (out-in): focus once the new step is in the DOM */
function onStepEntered() {
  if (step.value === 'code') boxes.value[0]?.focus()
  else if (step.value === 'phone') document.getElementById('auth-phone')?.focus()
}

function onDigit(i: number, event: Event) {
  const input = event.target as HTMLInputElement
  const value = toLatinDigits(input.value).replace(/\D/g, '')
  if (value.length > 1) return fill(value, i)
  digits.value[i] = value
  input.value = value
  if (value && i < length.value - 1) boxes.value[i + 1]?.focus()
  if (digits.value.every(Boolean)) verify()
}

function fill(value: string, from = 0) {
  value.slice(0, length.value - from).split('').forEach((d, k) => (digits.value[from + k] = d))
  boxes.value[Math.min(length.value - 1, from + value.length)]?.focus()
  if (digits.value.every(Boolean)) verify()
}

function onKey(i: number, event: KeyboardEvent) {
  if (event.key === 'Backspace' && !digits.value[i] && i > 0) boxes.value[i - 1]?.focus()
}

function onPaste(event: ClipboardEvent) {
  const text = toLatinDigits(event.clipboardData?.getData('text') ?? '').replace(/\D/g, '')
  if (!text) return
  event.preventDefault()
  fill(text)
}

function verify() {
  if (!digits.value.every(Boolean)) {
    codeError.value = `کد ${toFaDigits(length.value)} رقمی را کامل وارد کنید.`
    return
  }
  // A real store verifies the code with its API here.
  clearInterval(timer)
  step.value = 'done'
}

function editPhone() {
  clearInterval(timer)
  step.value = 'phone'
}
</script>

<template>
  <section class="page-container">
    <div class="grid overflow-hidden rounded-panel bg-surface shadow-card lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]">
      <!-- form -->
      <div class="flex flex-col justify-center px-6 py-10 sm:px-12 md:py-14 xl:px-20 xl:py-20">
        <Transition mode="out-in" @enter="onStepEntered" enter-active-class="transition duration-200" enter-from-class="opacity-0 translate-y-2" leave-active-class="transition duration-150" leave-to-class="opacity-0">
          <!-- phone -->
          <form v-if="step === 'phone'" key="phone" class="mx-auto w-full max-w-md" novalidate @submit.prevent="sendCode">
            <span class="grid size-14 place-items-center rounded-control bg-tint-soft text-primary-deep"><AppIcon name="user" :size="28" /></span>
            <RichText as="h1" :text="title" class="mt-6 text-[24px] font-medium md:text-[30px]" />
            <p class="mt-3 text-[14px] leading-[2] text-ink-muted">{{ subtitle }}</p>
            <FormField :label="phoneLabel" field-id="auth-phone" :error="phoneError" class="mt-8">
              <input
                id="auth-phone"
                v-model="phone"
                class="field-control h-14 text-left text-[17px] tracking-wider"
                dir="ltr"
                inputmode="tel"
                autocomplete="tel"
                placeholder="09xx xxx xxxx"
                :aria-invalid="phoneError ? 'true' : undefined"
                :aria-describedby="phoneError ? 'auth-phone-error' : undefined"
              />
            </FormField>
            <button type="submit" class="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-control bg-primary text-[16px] font-bold text-on-primary transition hover:shadow-card">
              {{ sendLabel }} <AppIcon name="arrow-left" :size="20" />
            </button>
            <RichText as="p" :text="terms" class="mt-5 text-center text-[12px] leading-[2] text-ink-muted" />
          </form>

          <!-- code -->
          <form v-else-if="step === 'code'" key="code" class="mx-auto w-full max-w-md" novalidate @submit.prevent="verify">
            <span class="grid size-14 place-items-center rounded-control bg-tint-soft text-primary-deep"><AppIcon name="key" :size="28" /></span>
            <h1 class="mt-6 text-[24px] font-extrabold md:text-[28px]">کد تایید را وارد کنید</h1>
            <p class="mt-3 text-[14px] leading-[2] text-ink-muted">
              کد {{ toFaDigits(length) }} رقمی به شمارهٔ <bdi class="font-bold text-ink" dir="ltr">{{ toFaDigits(normalizedPhone) }}</bdi> پیامک شد.
              <button type="button" class="ms-1 inline-flex items-center gap-1 font-bold text-accent hover:underline" @click="editPhone">
                <AppIcon name="edit" :size="15" /> ویرایش شماره
              </button>
            </p>
            <fieldset class="mt-8">
              <legend class="sr-only">کد تایید</legend>
              <div class="flex justify-center gap-2.5 sm:gap-3" dir="ltr" @paste="onPaste">
                <input
                  v-for="(_, i) in digits"
                  :key="i"
                  :ref="(el) => { if (el) boxes[i] = el as HTMLInputElement }"
                  :value="digits[i]"
                  class="field-control size-14 px-0 text-center text-[22px] font-extrabold sm:size-16"
                  inputmode="numeric"
                  maxlength="6"
                  :autocomplete="i === 0 ? 'one-time-code' : 'off'"
                  :aria-label="`رقم ${toFaDigits(i + 1)}`"
                  :aria-invalid="codeError ? 'true' : undefined"
                  @input="onDigit(i, $event)"
                  @keydown="onKey(i, $event)"
                />
              </div>
            </fieldset>
            <p v-if="codeError" class="mt-3 text-center text-[12px] font-medium text-[#d93a40]" role="alert">{{ codeError }}</p>
            <button type="submit" class="mt-7 flex h-14 w-full items-center justify-center gap-2 rounded-control bg-primary text-[16px] font-bold text-on-primary transition hover:shadow-card">
              {{ verifyLabel }}
            </button>
            <p class="mt-5 text-center text-[13px] text-ink-muted" aria-live="polite">
              <template v-if="seconds > 0">ارسال دوبارهٔ کد تا <span class="font-bold text-ink" dir="ltr">{{ countdown }}</span></template>
              <button v-else type="button" class="font-bold text-accent hover:underline" @click="sendCode">ارسال دوبارهٔ کد</button>
            </p>
          </form>

          <!-- done -->
          <div v-else key="done" class="mx-auto w-full max-w-md text-center" role="status">
            <span class="mx-auto grid size-20 place-items-center rounded-full bg-accent text-on-accent shadow-card"><AppIcon name="check" :size="40" /></span>
            <p class="mt-6 text-[24px] font-black">{{ successTitle }}</p>
            <p class="mt-3 text-[14px] leading-[2] text-ink-muted">{{ successText }}</p>
            <SmartLink :to="successAction.href" class="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-[15px] font-bold text-on-primary transition hover:shadow-card">
              {{ successAction.label }} <AppIcon name="arrow-left" :size="18" />
            </SmartLink>
          </div>
        </Transition>
      </div>

      <!-- panel -->
      <div class="relative isolate hidden overflow-hidden bg-primary px-10 pt-14 text-on-primary lg:flex lg:flex-col xl:px-16 xl:pt-20">
        <SwirlRings class="absolute -top-48 -left-56 -z-10 w-[760px] text-white/[0.1]" />
        <ThemeDonut class="absolute top-10 left-10 w-16" />
        <SparkleStar :size="20" twinkle class="absolute top-[42%] left-[18%] text-white" />
        <SparkleStar :size="12" class="absolute top-24 right-[46%] text-white/80" />
        <RichText as="p" :text="panelTitle" class="text-[26px] font-medium xl:text-[30px]" />
        <p class="mt-3 max-w-sm text-[14px] leading-[2] opacity-85">{{ panelText }}</p>
        <ul class="mt-6 space-y-3">
          <li v-for="benefit in benefits" :key="benefit" class="flex items-center gap-3 text-[14px] font-medium">
            <span class="grid size-6 shrink-0 place-items-center rounded-full bg-surface text-accent"><AppIcon name="check" :size="14" /></span>
            {{ benefit }}
          </li>
        </ul>
        <img :src="image" alt="" class="mx-auto mt-auto w-[78%] max-w-[360px] translate-y-1 pt-8" />
      </div>
    </div>
  </section>
</template>
