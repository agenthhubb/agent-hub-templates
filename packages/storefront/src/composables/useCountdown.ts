import { onBeforeUnmount, onMounted, ref } from 'vue'
import { fa } from '../utils/format'

/** Countdown to the end of the current day (demo flash-sale timer). */
export function useCountdown() {
  const left = ref({ h: '۰۰', m: '۰۰', s: '۰۰' })
  let timer: ReturnType<typeof setInterval> | undefined
  const pad = (n: number) => fa(String(n).padStart(2, '0'))
  function tick() {
    const now = new Date()
    const end = new Date(now)
    end.setHours(23, 59, 59, 999)
    const d = Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000))
    left.value = { h: pad(Math.floor(d / 3600)), m: pad(Math.floor((d % 3600) / 60)), s: pad(d % 60) }
  }
  onMounted(() => {
    tick()
    timer = setInterval(tick, 1000)
  })
  onBeforeUnmount(() => clearInterval(timer))
  return left
}
