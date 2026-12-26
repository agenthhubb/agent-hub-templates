<script setup lang="ts">
import { useSite } from '@templates/core'
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { prefersStill } from '@/composables/useInView'

/**
 * Horizontal threads that drift and part around the pointer. Without a pointer the gap wanders by itself.
 * Each thread is one path; near the pointer it is stroked again in the accent colour.
 */
const canvas = ref<HTMLCanvasElement | null>(null)
const { theme } = useSite()
const GAP = 26
const STEP = 12

let ctx: CanvasRenderingContext2D | null = null
let width = 0
let height = 0
let frame = 0
let time = 0
let last = 0
let base = ''
let lit = ''
let visible = true
const still = prefersStill()
const eye = { x: 0, y: 0, tx: 0, ty: 0, held: false }

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(' ')
function readColours() {
  base = rgb(theme.value.colors.ink)
  lit = rgb(theme.value.colors.accent)
}
function resize() {
  const el = canvas.value
  if (!el) return
  const ratio = Math.min(2, window.devicePixelRatio || 1)
  const first = !width
  width = el.clientWidth
  height = el.clientHeight
  el.width = width * ratio
  el.height = height * ratio
  ctx = el.getContext('2d')
  ctx?.setTransform(ratio, 0, 0, ratio, 0, 0)
  if (first) Object.assign(eye, { x: width / 2, y: height * 0.74, tx: width / 2, ty: height * 0.74 })
  if (still) draw()
}

function draw() {
  if (!ctx || !width) return
  ctx.clearRect(0, 0, width, height)
  ctx.lineWidth = 1
  const reach = Math.min(190, width * 0.34)
  for (let i = 0, y0 = GAP / 2; y0 < height; i++, y0 += GAP) {
    const dy = (y0 - eye.y) / 96
    const near = Math.exp(-dy * dy * 0.55)
    const push = 62 * Math.tanh(dy * 2.3) * near
    ctx.beginPath()
    for (let x = -STEP; x <= width + STEP; x += STEP) {
      const dx = (x - eye.x) / reach
      const y = y0 + 7 * Math.sin(x * 0.0042 + i * 0.34 + time * 0.5) + 3.5 * Math.sin(x * 0.0091 - time * 0.36 + i * 0.8) + push * Math.exp(-dx * dx)
      if (x < 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    const fade = Math.min(1, y0 / 170) * Math.min(1, (height - y0) / 150)
    ctx.strokeStyle = `rgb(${base} / ${0.105 * fade})`
    ctx.stroke()
    if (near < 0.06) continue
    const glow = ctx.createLinearGradient(eye.x - reach * 1.7, 0, eye.x + reach * 1.7, 0)
    glow.addColorStop(0, `rgb(${lit} / 0)`)
    glow.addColorStop(0.5, `rgb(${lit} / ${0.9 * near * Math.min(1, fade * 1.6)})`)
    glow.addColorStop(1, `rgb(${lit} / 0)`)
    ctx.strokeStyle = glow
    ctx.stroke()
  }
}
function loop(now: number) {
  const dt = Math.min(0.05, last ? (now - last) / 1000 : 0)
  last = now
  time += dt
  if (!eye.held) {
    eye.tx = width * (0.5 + 0.33 * Math.sin(time * 0.24))
    eye.ty = height * (0.56 + 0.2 * Math.cos(time * 0.33))
  }
  const ease = 1 - Math.exp(-dt * (eye.held ? 5 : 1.6))
  eye.x += (eye.tx - eye.x) * ease
  eye.y += (eye.ty - eye.y) * ease
  draw()
  frame = visible ? requestAnimationFrame(loop) : 0
}
function play() {
  if (still || frame || !visible) return
  last = 0
  frame = requestAnimationFrame(loop)
}

function onMove(event: PointerEvent) {
  if (event.pointerType === 'touch' || !canvas.value) return
  const box = canvas.value.getBoundingClientRect()
  eye.held = event.clientY < box.bottom && event.clientY > box.top
  if (eye.held) { eye.tx = event.clientX - box.left; eye.ty = event.clientY - box.top }
}
const release = () => (eye.held = false)

let sizes: ResizeObserver | undefined
let sight: IntersectionObserver | undefined
onMounted(() => {
  readColours()
  sizes = new ResizeObserver(resize)
  sizes.observe(canvas.value!)
  sight = new IntersectionObserver(([entry]) => { visible = !!entry?.isIntersecting; play() })
  sight.observe(canvas.value!)
  window.addEventListener('pointermove', onMove, { passive: true })
  document.documentElement.addEventListener('pointerleave', release)
})
watch(() => theme.value.colors, () => { readColours(); if (still) draw() })
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  visible = false
  sizes?.disconnect()
  sight?.disconnect()
  window.removeEventListener('pointermove', onMove)
  document.documentElement.removeEventListener('pointerleave', release)
})
</script>

<template><canvas ref="canvas" class="size-full" aria-hidden="true" /></template>
