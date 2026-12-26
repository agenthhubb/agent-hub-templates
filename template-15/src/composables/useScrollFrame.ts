import { onBeforeUnmount, onMounted } from 'vue'

/** Runs `measure` once per frame while the page scrolls or resizes. */
export function useScrollFrame(measure: () => void) {
  let frame = 0
  const queue = () => {
    if (frame) return
    frame = requestAnimationFrame(() => {
      frame = 0
      measure()
    })
  }
  onMounted(() => {
    measure()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
  })
  onBeforeUnmount(() => {
    cancelAnimationFrame(frame)
    window.removeEventListener('scroll', queue)
    window.removeEventListener('resize', queue)
  })
}

export const clamp01 = (n: number) => Math.min(1, Math.max(0, n))
export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
