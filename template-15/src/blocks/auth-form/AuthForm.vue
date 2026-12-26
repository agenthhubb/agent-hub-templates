<script setup lang="ts">
import { isIranMobile, RichText, SmartLink, toFaDigits, toLatinDigits } from '@templates/core'
import { computed, onBeforeUnmount, ref } from 'vue'
import FormField from '@/components/form/FormField.vue'
import RobotScene from '@/components/robot/RobotScene.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { AuthFormProps } from '.'

const props = defineProps<AuthFormProps>()
const step = ref<'phone' | 'code' | 'done'>('phone')
const name = ref('')
const nameError = ref('')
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
  nameError.value = !props.askName || name.value.trim().length > 1 ? '' : 'نام کسب‌وکار را بنویسید.'
  phoneError.value = isIranMobile(phone.value) ? '' : 'شمارهٔ موبایل معتبر نیست (مثلاً ۰۹۱۲۳۴۵۶۷۸۹).'
  if (nameError.value || phoneError.value) return void document.getElementById(nameError.value ? 'auth-name' : 'auth-phone')?.focus()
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
  <section class="border-b border-line">
    <div class="rail lg:grid lg:min-h-[680px] lg:grid-cols-2">
      <div class="flex flex-col justify-center px-5 py-14 md:px-16">
        <Transition name="step" mode="out-in" @enter="onEntered">
          <form v-if="step === 'phone'" key="phone" class="mx-auto w-full max-w-md" novalidate @submit.prevent="sendCode">
            <h1 class="text-balance text-3xl leading-[1.5] font-extrabold"><RichText :text="title" /></h1><p class="mt-3 leading-8 text-ink-muted">{{ subtitle }}</p>
            <FormField v-if="askName" label="نام کسب‌وکار" field-id="auth-name" :error="nameError" class="mt-7"><input id="auth-name" v-model="name" class="field-control h-14" autocomplete="organization" :aria-invalid="nameError ? 'true' : undefined" :aria-describedby="nameError ? 'auth-name-error' : undefined" /></FormField>
            <FormField label="شمارهٔ موبایل" field-id="auth-phone" :error="phoneError" class="mt-6"><input id="auth-phone" v-model="phone" class="field-control h-14 text-left text-[17px]" dir="ltr" inputmode="tel" autocomplete="tel" placeholder="09xx xxx xxxx" :aria-invalid="phoneError ? 'true' : undefined" :aria-describedby="phoneError ? 'auth-phone-error' : undefined" /></FormField>
            <button type="submit" class="btn-bevel mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-lg text-[16px] font-bold transition-opacity hover:opacity-90">{{ sendLabel }}<AppIcon name="arrow-left" :size="19" /></button>
            <p class="mt-6 text-center text-sm text-ink-muted">{{ switchText }} <SmartLink :to="switchHref" class="font-bold text-primary hover:underline">{{ switchLabel }}</SmartLink></p>
          </form>
          <form v-else-if="step === 'code'" key="code" class="mx-auto w-full max-w-md" novalidate @submit.prevent="verify">
            <h1 class="text-balance text-3xl leading-[1.5] font-extrabold">کد را وارد کنید</h1>
            <p class="mt-3 leading-8 text-ink-muted">کد {{ toFaDigits(length) }} رقمی به <bdi class="font-bold text-ink" dir="ltr">{{ shownPhone }}</bdi> فرستاده شد. <button type="button" class="font-bold text-primary hover:underline" @click="step = 'phone'">ویرایش شماره</button></p>
            <fieldset class="mt-8"><legend class="sr-only">کد ورود</legend><div class="flex justify-center gap-3" dir="ltr" @paste="onPaste"><input v-for="(d, i) in digits" :key="i" :ref="(el) => { if (el) boxes[i] = el as HTMLInputElement }" :value="d" class="field-control size-14 px-0 text-center text-2xl font-extrabold" inputmode="numeric" :autocomplete="i === 0 ? 'one-time-code' : 'off'" :aria-label="`رقم ${toFaDigits(i + 1)}`" @input="onDigit(i, $event)" @keydown="onKey(i, $event)" /></div></fieldset>
            <p v-if="codeError" class="mt-3 text-center text-xs font-medium text-danger" role="alert">{{ codeError }}</p>
            <button type="submit" class="btn-bevel mt-7 flex h-14 w-full items-center justify-center rounded-lg text-[16px] font-bold transition-opacity hover:opacity-90">{{ verifyLabel }}</button>
            <p class="mt-5 text-center text-sm text-ink-muted"><template v-if="seconds > 0">ارسال دوباره تا <span class="font-bold text-ink" dir="ltr">{{ countdown }}</span></template><button v-else type="button" class="font-bold text-primary hover:underline" @click="sendCode">ارسال دوبارهٔ کد</button></p>
          </form>
          <div v-else key="done" class="mx-auto text-center" role="status"><span class="mx-auto grid size-16 place-items-center rounded-full bg-primary text-on-primary"><AppIcon name="check" :size="32" /></span><p class="mt-6 text-2xl font-extrabold">{{ successTitle }}</p><p class="mt-3 text-ink-muted">{{ successText }}</p></div>
        </Transition>
      </div>
      <div class="paper-dots relative hidden flex-col items-center justify-center overflow-hidden border-s border-line bg-mist px-10 lg:flex">
        <RobotScene class="h-[340px] w-full" />
        <p class="text-2xl font-extrabold">{{ panelTitle }}</p>
        <ul class="mt-6 flex flex-col gap-3"><li v-for="b in benefits" :key="b" class="flex items-center gap-2.5 text-[15px] font-medium"><i class="grid size-6 place-items-center rounded-full bg-primary text-on-primary"><AppIcon name="check" :size="14" :stroke="3" /></i>{{ b }}</li></ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.step-enter-active, .step-leave-active { transition: opacity 0.18s, transform 0.18s; }
.step-enter-from { opacity: 0; transform: translateY(8px); }
.step-leave-to { opacity: 0; }
</style>
