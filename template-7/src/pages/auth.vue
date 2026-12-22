<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowRight, X } from 'lucide-vue-next'
import { fa, useAuth, useHead } from '@templates/storefront'
import ZLogo from '@/components/ZLogo.vue'

const router = useRouter()
useHead({ title: 'ورود به زیگ' })
const auth = useAuth()
const route = useRoute()
const step = ref<1 | 2 | 3>(1)
const phone = ref('')
const code = ref('')
const name = ref('')
const err = ref('')
const secs = ref(0)
let t: ReturnType<typeof setInterval> | undefined
const digits = computed(() => phone.value.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/\D/g, ''))
function send() {
  if (!/^09\d{9}$/.test(digits.value)) return (err.value = 'شماره باید ۱۱ رقم و با ۰۹ شروع شود')
  err.value = ''
  step.value = 2
  secs.value = 60
  clearInterval(t)
  t = setInterval(() => (secs.value > 0 ? secs.value-- : clearInterval(t)), 1000)
}
watch(code, (v) => {
  code.value = v.replace(/\D/g, '').slice(0, 5)
  if (code.value.length === 5) step.value = 3
})
function finish() {
  auth.login(digits.value, name.value || 'دوست زیگ')
  router.push((route.query.redirect as string) || '/account')
}
onBeforeUnmount(() => clearInterval(t))
</script>

<template>
  <div class="relative grid min-h-dvh place-items-center overflow-hidden bg-ink p-4 text-page">
    <p class="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center text-[28vw] font-black leading-none tracking-tighter text-white/[.04]" aria-hidden="true">ZIG</p>
    <RouterLink to="/" class="absolute left-5 top-5 z-icon border border-white/15" aria-label="بستن"><X class="size-5" /></RouterLink>
    <div class="relative w-full max-w-md rounded-[2rem] bg-page p-8 text-ink md:p-10">
      <ZLogo />
      <div class="mt-8 flex gap-1.5">
        <span v-for="n in 3" :key="n" class="h-1 flex-1 rounded-full transition" :class="n <= step ? 'bg-ink' : 'bg-line'" />
      </div>

      <form v-if="step === 1" class="mt-8" @submit.prevent="send">
        <h1 class="text-3xl font-black">سلام 👋</h1>
        <p class="mt-2 text-sm text-muted">با شماره موبایل وارد شو یا حساب بساز.</p>
        <label class="z-label mt-8" for="ph">شماره موبایل</label>
        <input id="ph" v-model="phone" class="z-input h-14 text-lg font-bold tracking-widest" dir="ltr" inputmode="tel" autocomplete="tel" placeholder="0912 345 6789" autofocus>
        <p v-if="err" class="mt-2 text-xs font-bold text-red-500">{{ err }}</p>
        <button class="z-btn z-btn-ink mt-6 h-14 w-full">ارسال کد</button>
        <p class="mt-5 text-center text-[11px] leading-5 text-muted">با ادامه، <RouterLink to="/faq" class="underline">قوانین زیگ</RouterLink> را می‌پذیری.</p>
      </form>

      <form v-else-if="step === 2" class="mt-8" @submit.prevent="step = 3">
        <button type="button" class="z-icon -mr-3" aria-label="بازگشت" @click="step = 1"><ArrowRight class="size-5" /></button>
        <h1 class="mt-2 text-3xl font-black">کد را وارد کن</h1>
        <p class="mt-2 text-sm text-muted">به <b dir="ltr">{{ phone }}</b> فرستادیم.</p>
        <div class="relative mt-8" dir="ltr">
          <input v-model="code" class="absolute inset-0 opacity-0" inputmode="numeric" autocomplete="one-time-code" aria-label="کد تأیید" autofocus>
          <div class="pointer-events-none grid grid-cols-5 gap-2">
            <span v-for="i in 5" :key="i" class="grid h-16 place-items-center rounded-2xl border-[1.5px] text-2xl font-black transition" :class="code.length === i - 1 ? 'border-ink' : 'border-line'">{{ code[i - 1] ?? '' }}</span>
          </div>
        </div>
        <p class="mt-3 text-xs text-muted">نسخه نمایشی: هر ۵ رقمی قبول است.</p>
        <p class="mt-6 text-center text-sm font-bold">
          <span v-if="secs" class="text-muted">ارسال دوباره تا {{ fa(secs) }} ثانیه</span>
          <button v-else type="button" class="underline underline-offset-4" @click="send">ارسال دوباره</button>
        </p>
      </form>

      <form v-else class="mt-8" @submit.prevent="finish">
        <h1 class="text-3xl font-black">خوش اومدی!</h1>
        <p class="mt-2 text-sm text-muted">اسمت چیه؟</p>
        <input v-model="name" class="z-input mt-8 h-14" autocomplete="name" placeholder="نام و نام خانوادگی" aria-label="نام">
        <button class="z-btn z-btn-lime mt-6 h-14 w-full">بزن بریم</button>
      </form>
    </div>
  </div>
</template>
