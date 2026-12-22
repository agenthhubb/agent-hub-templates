import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuth } from './useAuth'

// Demo phone + one-time-code login. Any 5-digit code is accepted; nothing is sent anywhere.
export function useOtpLogin(defaultName = 'کاربر') {
  const auth = useAuth()
  const route = useRoute()
  const router = useRouter()
  const step = ref<1 | 2 | 3>(1)
  const phone = ref('')
  const code = ref('')
  const name = ref('')
  const error = ref('')
  const seconds = ref(0)
  let timer: ReturnType<typeof setInterval> | undefined

  const digits = computed(() => phone.value.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/\D/g, ''))
  const valid = computed(() => /^09\d{9}$/.test(digits.value))

  function send() {
    if (!valid.value) return void (error.value = 'شماره موبایل معتبر نیست (۱۱ رقم، شروع با ۰۹)')
    error.value = ''
    step.value = 2
    seconds.value = 60
    clearInterval(timer)
    timer = setInterval(() => (seconds.value > 0 ? seconds.value-- : clearInterval(timer)), 1000)
  }
  watch(code, (v) => {
    const clean = v.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/\D/g, '').slice(0, 5)
    if (clean !== v) code.value = clean
    if (clean.length === 5) step.value = 3
  })
  function finish() {
    auth.login(digits.value, name.value || defaultName)
    router.push((route.query.redirect as string) || '/account')
  }
  onBeforeUnmount(() => clearInterval(timer))
  return { step, phone, code, name, error, seconds, send, finish }
}
