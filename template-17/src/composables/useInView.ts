import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'

/** True while the element is on screen; with `once` it stays true after the first time. */
export function useInView(target: Ref<Element | null>, options: { once?: boolean; threshold?: number; margin?: string } = {}) {
  const inView = ref(false)
  let observer: IntersectionObserver | undefined
  onMounted(() => {
    if (!target.value) return
    observer = new IntersectionObserver(([entry]) => {
      inView.value = !!entry?.isIntersecting
      if (options.once && inView.value) observer?.disconnect()
    }, { threshold: options.threshold ?? 0, rootMargin: options.margin })
    observer.observe(target.value)
  })
  onBeforeUnmount(() => observer?.disconnect())
  return inView
}

export const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
