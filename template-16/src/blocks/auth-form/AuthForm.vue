<script setup lang="ts">
import { isIranMobile, toFaDigits, toLatinDigits } from '@templates/core'
import { computed, onBeforeUnmount, ref } from 'vue'
import FormField from '@/components/form/FormField.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import BtnLink from '@/components/ui/BtnLink.vue'
import PhotoBox from '@/components/ui/PhotoBox.vue'
import type { AuthFormProps } from '.'

const props = defineProps<AuthFormProps>()
const step = ref<'phone' | 'code' | 'done'>('phone')
const phone = ref('')
const phoneError = ref('')
const digits = ref<string[]>([])
const codeError = ref('')
const seconds = ref(0)
const boxes = ref<HTMLInputElement[]>([])
let timer: ReturnType<typeof setInterval> | undefined

const length = computed(() => Math.min(6, Math.max(4, props.codeLength || 5)))
const shownPhone = computed(() => toFaDigits(toLatinDigits(phone.value).replace(/[\s-]/g, '').replace(/^(\+98|0098)/, '0')))
const countdown = computed(() => toFaDigits(`${Math.floor(seconds.value / 60)}:${String(seconds.value % 60).padStart(2, '0')}`))

function startTimer() {
  clearInterval(timer)
  seconds.value = props.resendSeconds
  timer = setInterval(() => {
    seconds.value -= 1
    if (seconds.value <= 0) clearInterval(timer)
  }, 1000)
}
onBeforeUnmount(() => clearInterval(timer))

function sendCode() {
  phoneError.value = isIranMobile(phone.value) ? '' : 'شمارهٔ موبایل معتبر نیست (مثلاً ۰۹۱۲۳۴۵۶۷۸۹).'
  if (phoneError.value) return void document.getElementById('auth-phone')?.focus()
  // A real site calls its OTP endpoint here.
  digits.value = Array.from({ length: length.value }, () => '')
  codeError.value = ''
  if (step.value === 'code') boxes.value[0]?.focus()
  step.value = 'code'
  startTimer()
}
/** the step swap is animated: focus once the new step is in the DOM */
function onEntered() {
  if (step.value === 'code') boxes.value[0]?.focus()
  else if (step.value === 'phone') document.getElementById('auth-phone')?.focus()
}
function fill(value: string, from = 0) {
  value.slice(0, length.value - from).split('').forEach((d, k) => (digits.value[from + k] = d))
  boxes.value[Math.min(length.value - 1, from + value.length)]?.focus()
  if (digits.value.every(Boolean)) verify()
}
function onDigit(i: number, event: Event) {
  const input = event.target as HTMLInputElement
  const value = toLatinDigits(input.value).replace(/\D/g, '')
  input.value = value.slice(0, 1)
  if (value) fill(value, i)
  else digits.value[i] = ''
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
  if (!digits.value.every(Boolean)) return void (codeError.value = `کد ${toFaDigits(length.value)} رقمی را کامل وارد کنید.`)
  // A real site verifies the code with its API here.
  clearInterval(timer)
  step.value = 'done'
}
</script>

<template>
  <section class="inner grid gap-10 lg:grid-cols-2">
    <div class="flex min-h-[26rem] flex-col justify-center lg:min-h-[34rem]">
      <Transition name="step" mode="out-in" @enter="onEntered">
        <form v-if="step === 'phone'" key="phone" class="mx-auto w-full max-w-sm" novalidate @submit.prevent="sendCode">
          <h1 class="text-[1.75rem] font-black">{{ title }}</h1><p class="mt-2 leading-8 text-ink-muted">{{ text }}</p>
          <FormField label="شمارهٔ موبایل" field-id="auth-phone" :error="phoneError" class="mt-7"><input id="auth-phone" v-model="phone" class="field-control h-14 text-left text-[1.0625rem]" dir="ltr" inputmode="tel" autocomplete="tel" placeholder="09xx xxx xxxx" :aria-invalid="phoneError ? 'true' : undefined" :aria-describedby="phoneError ? 'auth-phone-error' : undefined" /></FormField>
          <button type="submit" class="mt-5 flex h-13 w-full items-center justify-center gap-2 rounded-btn bg-primary font-bold text-on-primary transition-[filter] hover:brightness-95">فرستادن کد<AppIcon name="arrow-left" /></button>
        </form>
        <form v-else-if="step === 'code'" key="code" class="mx-auto w-full max-w-sm" novalidate @submit.prevent="verify">
          <h1 class="text-[1.75rem] font-black">کد پیامک‌شده را بنویسید</h1><p class="mt-2 leading-8 text-ink-muted">به <bdi class="font-bold text-ink" dir="ltr">{{ shownPhone }}</bdi> فرستادیم. <button type="button" class="min-h-10 font-bold text-gold-ink hover:underline" @click="step = 'phone'">تغییر شماره</button></p>
          <fieldset class="mt-6"><legend class="sr-only">کد ورود</legend><div class="flex justify-between gap-2" dir="ltr" @paste="onPaste"><input v-for="(d, i) in digits" :key="i" :ref="(el) => { if (el) boxes[i] = el as HTMLInputElement }" :value="toFaDigits(d)" class="field-control h-15 max-w-15 px-0 text-center text-2xl font-extrabold" inputmode="numeric" :autocomplete="i === 0 ? 'one-time-code' : 'off'" :aria-label="`رقم ${toFaDigits(i + 1)}`" @input="onDigit(i, $event)" @keydown="onKey(i, $event)" /></div></fieldset>
          <p v-if="codeError" class="mt-3 text-xs font-medium text-danger" role="alert">{{ codeError }}</p>
          <button type="submit" class="mt-6 flex h-13 w-full items-center justify-center rounded-btn bg-primary font-bold text-on-primary transition-[filter] hover:brightness-95">ورود</button>
          <p class="mt-4 text-center text-sm text-ink-muted"><template v-if="seconds > 0">ارسال دوباره تا <span class="font-bold text-ink" dir="ltr">{{ countdown }}</span></template><button v-else type="button" class="min-h-10 font-bold text-gold-ink hover:underline" @click="sendCode">ارسال دوبارهٔ کد</button></p>
        </form>
        <div v-else key="done" class="mx-auto w-full max-w-sm" role="status"><AppIcon name="user-check" :size="46" :stroke="1.6" class="text-gold-ink" /><h1 class="mt-4 text-[1.75rem] font-black">{{ doneTitle }}</h1><p class="mt-2 leading-8 text-ink-muted">{{ doneText }}</p><BtnLink :to="doneHref" :label="doneLabel" class="mt-6" /></div>
      </Transition>
    </div>
    <figure class="relative hidden overflow-hidden rounded-panel lg:block"><PhotoBox :src="image" eager class="absolute inset-0 size-full" /><figcaption class="absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,rgb(0_0_0/.65))] p-8 pt-24 text-xl leading-9 font-extrabold text-white">{{ caption }}</figcaption></figure>
  </section>
</template>

<style scoped>
.step-enter-active, .step-leave-active { transition: opacity 0.18s, transform 0.18s; }
.step-enter-from { opacity: 0; transform: translateY(8px); }
.step-leave-to { opacity: 0; }
</style>
