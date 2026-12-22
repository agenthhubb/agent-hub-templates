<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowRight, Smartphone, ShieldCheck } from 'lucide-vue-next'
import { fa, photo, useAuth, useHead } from '@templates/storefront'
import Logo from '@/components/Logo.vue'

const router = useRouter()
useHead({ title: 'ورود | ثبت‌نام — تکانو' })

const auth = useAuth()
const route = useRoute()
const step = ref<'phone' | 'otp' | 'name'>('phone')
const phone = ref('')
const otp = ref(['', '', '', '', ''])
const name = ref('')
const seconds = ref(0)
const error = ref('')
const otpRefs = ref<HTMLInputElement[]>([])
let timer: ReturnType<typeof setInterval> | undefined

const normalized = computed(() => phone.value.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/\D/g, ''))
const phoneValid = computed(() => /^09\d{9}$/.test(normalized.value))

function startTimer() {
  seconds.value = 90
  clearInterval(timer)
  timer = setInterval(() => (seconds.value > 0 ? seconds.value-- : clearInterval(timer)), 1000)
}
function sendCode() {
  if (!phoneValid.value) return (error.value = 'شماره موبایل معتبر نیست')
  error.value = ''
  step.value = 'otp'
  startTimer()
  nextTick(() => otpRefs.value[0]?.focus())
}
function onOtp(i: number, e: Event) {
  const v = (e.target as HTMLInputElement).value.replace(/\D/g, '').slice(-1)
  otp.value[i] = v
  if (v && i < 4) otpRefs.value[i + 1]?.focus()
  if (otp.value.every(Boolean)) verify()
}
function onBack(i: number, e: KeyboardEvent) {
  if (e.key === 'Backspace' && !otp.value[i] && i > 0) otpRefs.value[i - 1]?.focus()
}
function verify() {
  // Demo: any 5-digit code is accepted.
  step.value = 'name'
}
function finish() {
  auth.login(normalized.value, name.value || 'کاربر تکانو')
  router.push((route.query.redirect as string) || '/account')
}
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <div class="grid min-h-dvh lg:grid-cols-2">
    <div class="flex flex-col p-6 md:p-10">
      <div class="flex items-center justify-between">
        <Logo />
        <RouterLink to="/" class="btn btn-ghost h-10 px-3 text-xs">بازگشت به فروشگاه</RouterLink>
      </div>
      <div class="m-auto w-full max-w-sm py-10">
        <Transition name="fade" mode="out-in">
          <form v-if="step === 'phone'" key="phone" @submit.prevent="sendCode">
            <span class="grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-500 dark:bg-brand-500/10"><Smartphone class="size-7" /></span>
            <h1 class="mt-6 text-2xl font-black">ورود | ثبت‌نام</h1>
            <p class="mt-2 text-sm text-muted">سلام! لطفاً شماره موبایل خود را وارد کنید.</p>
            <label class="label mt-8" for="phone">شماره موبایل</label>
            <input id="phone" v-model="phone" class="input h-13 text-left text-lg tracking-widest" dir="ltr" inputmode="tel" autocomplete="tel" placeholder="09xx xxx xxxx" autofocus>
            <p v-if="error" class="mt-2 text-xs text-brand-600">{{ error }}</p>
            <button class="btn btn-primary mt-6 h-12 w-full" :disabled="!phone">دریافت کد تأیید</button>
            <p class="mt-4 text-center text-[11px] leading-5 text-muted">ورود شما به معنای پذیرش <RouterLink to="/faq" class="text-brand-600">شرایط تکانو</RouterLink> و <RouterLink to="/faq" class="text-brand-600">قوانین حریم خصوصی</RouterLink> است.</p>
          </form>

          <form v-else-if="step === 'otp'" key="otp" @submit.prevent="verify">
            <button type="button" class="btn btn-ghost btn-icon" aria-label="بازگشت" @click="step = 'phone'"><ArrowRight class="size-5" /></button>
            <h1 class="mt-6 text-2xl font-black">کد تأیید را وارد کنید</h1>
            <p class="mt-2 text-sm text-muted">کد ۵ رقمی به شماره <b dir="ltr">{{ phone }}</b> ارسال شد. <button type="button" class="font-semibold text-brand-600" @click="step = 'phone'">ویرایش</button></p>
            <div class="mt-8 flex justify-between gap-2" dir="ltr">
              <input v-for="(_, i) in otp" :key="i" :ref="(el) => (otpRefs[i] = el as HTMLInputElement)" :value="otp[i]" class="input h-14 w-14 text-center text-xl font-black" inputmode="numeric" maxlength="1" :aria-label="`رقم ${i + 1}`" @input="onOtp(i, $event)" @keydown="onBack(i, $event)">
            </div>
            <p class="mt-2 text-[11px] text-muted">در این نسخه نمایشی، هر کد ۵ رقمی پذیرفته می‌شود.</p>
            <div class="mt-4 text-center text-sm">
              <span v-if="seconds" class="text-muted">ارسال مجدد کد تا {{ fa(Math.floor(seconds / 60)) }}:{{ fa(String(seconds % 60).padStart(2, '0')) }}</span>
              <button v-else type="button" class="font-semibold text-brand-600" @click="startTimer">ارسال مجدد کد</button>
            </div>
            <button class="btn btn-primary mt-6 h-12 w-full" :disabled="!otp.every(Boolean)">تأیید و ادامه</button>
          </form>

          <form v-else key="name" @submit.prevent="finish">
            <span class="grid size-14 place-items-center rounded-2xl bg-emerald-500/10 text-emerald-600"><ShieldCheck class="size-7" /></span>
            <h1 class="mt-6 text-2xl font-black">خوش آمدید!</h1>
            <p class="mt-2 text-sm text-muted">برای تکمیل ثبت‌نام، نام خود را وارد کنید.</p>
            <label class="label mt-8" for="name">نام و نام خانوادگی</label>
            <input id="name" v-model="name" class="input h-12" autocomplete="name" placeholder="مثلاً سارا محمدی">
            <button class="btn btn-primary mt-6 h-12 w-full">ورود به حساب</button>
            <button type="button" class="btn btn-ghost mt-2 w-full" @click="finish">بعداً</button>
          </form>
        </Transition>
      </div>
    </div>
    <div class="relative hidden overflow-hidden bg-brand-500 lg:block">
      <img :src="photo('gadgetsFlatlay', 1400)" alt="" class="absolute inset-0 size-full object-cover mix-blend-multiply opacity-60">
      <div class="absolute inset-0 bg-gradient-to-t from-brand-700/90 via-brand-600/30" />
      <div class="absolute inset-x-12 bottom-12 text-white">
        <p class="text-4xl font-black leading-tight">خرید هوشمند،<br>تحویل سریع.</p>
        <p class="mt-4 max-w-md text-white/80">با عضویت در تکانو از تخفیف‌های اختصاصی، پیگیری آسان سفارش و ۵٪ بازگشت اعتبار بهره‌مند شوید.</p>
      </div>
    </div>
  </div>
</template>
