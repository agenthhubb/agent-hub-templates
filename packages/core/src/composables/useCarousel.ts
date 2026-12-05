import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'

/**
 * Prev/next state for a native scroll-snap track (works in RTL, where
 * scrollLeft runs from 0 to negative values). Swipe and wheel come for free.
 * `next` moves toward the end of the list (leftwards in RTL).
 */
export function useCarousel(track: Ref<HTMLElement | null>) {
  const canPrev = ref(false)
  const canNext = ref(false)
  let observer: ResizeObserver | undefined
  let frame = 0

  function update() {
    const el = track.value
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    const pos = Math.abs(el.scrollLeft)
    canPrev.value = pos > 2
    canNext.value = pos < max - 2
  }

  function onScroll() {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(update)
  }

  function step(direction: 1 | -1) {
    const el = track.value
    if (!el) return
    const item = el.firstElementChild as HTMLElement | null
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    const distance = ((item?.offsetWidth ?? el.clientWidth) + gap) * direction
    const rtl = getComputedStyle(el).direction === 'rtl'
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: rtl ? -distance : distance, behavior: reduce ? 'auto' : 'smooth' })
  }

  onMounted(() => {
    const el = track.value
    if (!el) return
    el.addEventListener('scroll', onScroll, { passive: true })
    observer = new ResizeObserver(update)
    observer.observe(el)
    update()
  })

  onBeforeUnmount(() => {
    track.value?.removeEventListener('scroll', onScroll)
    observer?.disconnect()
    cancelAnimationFrame(frame)
  })

  return { canPrev, canNext, next: () => step(1), prev: () => step(-1), update }
}
