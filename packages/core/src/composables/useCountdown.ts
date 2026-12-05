import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * Live countdown to `endsAt` (ISO date). When the date is empty, invalid or already
 * past and `cycleHours` is set, it counts down to the end of the current cycle instead
 * (cycles start at the Unix epoch, so every visitor sees the same clock) — demo offers
 * never show 00:00:00.
 */
export function useCountdown(endsAt: () => string | undefined, options: { cycleHours?: () => number } = {}) {
  const now = ref(Date.now())
  let timer: ReturnType<typeof setInterval> | undefined

  const target = computed(() => {
    const fixed = endsAt() ? Date.parse(endsAt()!) : NaN
    if (Number.isFinite(fixed) && fixed > now.value) return fixed
    const hours = options.cycleHours?.() ?? 0
    if (hours <= 0) return Number.isFinite(fixed) ? fixed : now.value
    const cycle = hours * 3_600_000
    return Math.ceil((now.value + 1) / cycle) * cycle
  })

  const remaining = computed(() => Math.max(0, target.value - now.value))
  const parts = computed(() => {
    const total = Math.floor(remaining.value / 1000)
    return {
      days: Math.floor(total / 86400),
      hours: Math.floor((total % 86400) / 3600),
      minutes: Math.floor((total % 3600) / 60),
      seconds: total % 60,
    }
  })

  onMounted(() => {
    timer = setInterval(() => (now.value = Date.now()), 1000)
  })
  onBeforeUnmount(() => clearInterval(timer))

  return { parts, remaining, done: computed(() => remaining.value === 0) }
}
