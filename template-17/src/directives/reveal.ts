import type { Directive } from 'vue'

let observer: IntersectionObserver | undefined
const watcher = () => (observer ??= new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue
    entry.target.classList.add('is-in')
    observer!.unobserve(entry.target)
  }
}, { threshold: 0.08 }))

/** `v-reveal` or `v-reveal="120"` (delay in ms): fades up the first time it scrolls into view. */
export const vReveal: Directive<HTMLElement, number | undefined> = {
  beforeMount(el, { value }) {
    el.classList.add('reveal')
    if (value) el.style.transitionDelay = `${value}ms`
  },
  mounted: (el) => watcher().observe(el),
  beforeUnmount: (el) => observer?.unobserve(el),
}
