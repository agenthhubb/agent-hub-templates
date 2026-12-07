import { computed, onBeforeUnmount, onMounted, ref, type Ref } from 'vue'

/**
 * Pages of a native scroll-snap track, for the design's pager dots. A page is one
 * screenful of cards; works in RTL where scrollLeft runs from 0 to negative values.
 */
export function usePagedCarousel(track: Ref<HTMLElement | null>) {
  const pages = ref(1)
  const page = ref(0)
  let observer: ResizeObserver | undefined
  let frame = 0

  function metrics() {
    const el = track.value
    if (!el) return null
    const first = el.firstElementChild as HTMLElement | null
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    const item = (first?.offsetWidth ?? el.clientWidth) + gap
    const visible = Math.max(1, Math.round((el.clientWidth + gap) / item))
    const max = Math.max(0, el.scrollWidth - el.clientWidth)
    return { el, item, visible, max, count: el.children.length }
  }

  function update() {
    const m = metrics()
    if (!m) return
    pages.value = m.max <= 2 ? 1 : Math.max(1, Math.ceil(m.count / m.visible))
    const pos = Math.abs(m.el.scrollLeft)
    page.value = pos >= m.max - 2 ? pages.value - 1 : Math.min(pages.value - 1, Math.round(pos / (m.item * m.visible)))
  }

  function go(i: number) {
    const m = metrics()
    if (!m) return
    const target = Math.min(m.max, Math.max(0, i) * m.item * m.visible)
    const rtl = getComputedStyle(m.el).direction === 'rtl'
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    m.el.scrollTo({ left: rtl ? -target : target, behavior: reduce ? 'auto' : 'smooth' })
  }

  const onScroll = () => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(update)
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

  return { pages, page, go, update, canPrev: computed(() => page.value > 0), canNext: computed(() => page.value < pages.value - 1) }
}
