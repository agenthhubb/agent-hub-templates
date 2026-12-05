import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'

/** Border-box size of an element, kept up to date with a ResizeObserver. */
export function useElementSize(target: Ref<HTMLElement | SVGElement | null>) {
  const width = ref(0)
  const height = ref(0)
  let observer: ResizeObserver | undefined

  onMounted(() => {
    const el = target.value
    if (!el) return
    observer = new ResizeObserver(([entry]) => {
      const box = entry?.borderBoxSize?.[0]
      width.value = box ? box.inlineSize : el.getBoundingClientRect().width
      height.value = box ? box.blockSize : el.getBoundingClientRect().height
    })
    observer.observe(el)
  })
  onBeforeUnmount(() => observer?.disconnect())

  return { width, height }
}
