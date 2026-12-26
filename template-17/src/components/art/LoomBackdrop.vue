<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { prefersStill } from '@/composables/useInView'

/** Fixed behind the whole page: four warp threads with sliding beads, and small weaving tools that tumble as the page scrolls. */
const tools = [
  { id: 'spool', at: 'start-[91.500%] top-[17%] w-18', spin: [0.045, 0.02, 0.03], phone: true },
  { id: 'needle', at: 'start-[88%] top-[53%] w-15', spin: [0.03, 0.05, -0.04], phone: true },
  { id: 'cross', at: 'start-[91%] top-[70%] w-7', spin: [0.05, 0.06, 0.08], phone: false },
  { id: 'stitch', at: 'start-[6.500%] top-[34%] w-6', spin: [0.04, 0.05, 0.07], phone: true },
  { id: 'button', at: 'start-[14.500%] top-[72%] w-14', spin: [0.05, 0.03, 0.05], phone: false, inner: true },
  { id: 'threads', at: 'start-[75%] top-[45%] w-19', spin: [0.05, 0.02, 0.03], phone: false, inner: true },
  { id: 'knot', at: 'start-[34%] top-[9.500%] w-9', spin: [0.02, 0.05, 0.03], phone: false, inner: true },
]
const lines = [{ x: 20, s: 12, d: -4 }, { x: 40, s: 16, d: -9 }, { x: 60, s: 13, d: -6 }, { x: 80, s: 18, d: -2 }]
const box = ref<HTMLElement | null>(null)
/** Without the hero on screen, text runs over the middle of the page: `inner` tools leave and the beads fade, since a square under a Persian word reads as a dot. */
const quiet = ref(false)
const still = prefersStill()

let frame = 0
let at = 0
const target = { scroll: 0, x: 0, y: 0 }
const now = { x: 0, y: 0 }
/** tips back and forth instead of round and round: a line drawing seen edge-on breaks up into dots */
const swing = (degrees: number) => Math.sin((degrees * Math.PI) / 180) * 55
function tick() {
  at += (target.scroll - at) * 0.09
  now.x += (target.x - now.x) * 0.07
  now.y += (target.y - now.y) * 0.07
  const nodes = box.value?.children
  if (nodes) tools.forEach((tool, i) => {
    const [a, b, c] = tool.spin as [number, number, number]
    ;(nodes[i] as HTMLElement).style.transform = `perspective(800px) rotateX(${swing(at * a * 2) - now.y * 12}deg) rotateY(${swing(at * b * 2) + now.x * 12}deg) rotate(${at * c}deg)`
  })
  const busy = Math.abs(target.scroll - at) + Math.abs(target.x - now.x) * 50 + Math.abs(target.y - now.y) * 50 > 0.4
  frame = busy ? requestAnimationFrame(tick) : 0
}
const wake = () => (frame ||= requestAnimationFrame(tick))
const onScroll = () => {
  const hero = document.querySelector('.t17-hero')
  quiet.value = !hero || hero.getBoundingClientRect().bottom < window.innerHeight * 0.45
  if (still) return
  target.scroll = window.scrollY
  wake()
}
const onMove = (e: PointerEvent) => { target.x = e.clientX / window.innerWidth - 0.5; target.y = e.clientY / window.innerHeight - 0.5; wake() }
const route = useRoute()
watch(() => route.path, () => nextTick(onScroll))
onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
  if (!still) window.addEventListener('pointermove', onMove, { passive: true })
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('pointermove', onMove)
})
</script>

<template>
  <Teleport to="body">
    <div class="loom pointer-events-none fixed inset-0 -z-1 overflow-hidden" aria-hidden="true">
      <span v-for="(l, i) in lines" :key="l.x" class="absolute inset-y-0 w-px bg-ink/7" :class="(i === 1 || i === 2) && 'max-md:hidden'" :style="{ left: `${l.x}%` }"><i :class="quiet && 'opacity-25 max-md:opacity-0'" class="bead absolute -start-1 size-2.5 bg-accent/55 transition-opacity duration-500" :style="{ animationDuration: `${l.s}s`, animationDelay: `${l.d}s` }" /></span>
      <div ref="box">
        <div v-for="(tool, i) in tools" :key="tool.id" class="absolute transition-opacity duration-500" :class="[tool.at, !tool.phone && 'max-md:hidden', quiet && (tool.inner ? 'opacity-0' : tool.id === 'stitch' ? 'max-md:opacity-0' : 'max-md:opacity-40')]">
          <svg class="bob w-full overflow-visible" :viewBox="tool.id === 'needle' ? '0 0 60 60' : tool.id === 'spool' ? '0 0 72 84' : tool.id === 'threads' ? '0 0 76 46' : '0 0 40 40'" :style="{ animationDelay: `${-i * 1.1}s` }" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round">
            <template v-if="tool.id === 'spool'"><g class="text-ink/30" stroke="currentColor"><path d="M10 4h52l-7 11H17zM10 80h52l-7-11H17z" /><path d="M20 15v54M52 15v54" stroke-dasharray="3 5" /></g><path class="text-accent/75" stroke="currentColor" d="M20 22l32 5M20 30l32 5M20 38l32 5M20 46l32 5M20 54l32 5c12 2 14 12 6 18" /></template>
            <template v-else-if="tool.id === 'needle'"><path class="text-ink/40" stroke="currentColor" d="M6 54 48 12c3-3 7-4 8-2s-1 5-4 8L10 58z" /><path class="text-accent/75" stroke="currentColor" d="M52 12C40-4 22 2 26 14s22 8 16 20-26 4-34 12" /></template>
            <path v-else-if="tool.id === 'cross'" class="text-accent/85" fill="currentColor" stroke="none" d="M20 0c2 12 8 18 20 20-12 2-18 8-20 20-2-12-8-18-20-20C12 18 18 12 20 0Z" />
            <path v-else-if="tool.id === 'stitch'" class="text-ink/40" stroke="currentColor" stroke-width="3" d="M6 6l28 28M34 6 6 34" />
            <template v-else-if="tool.id === 'button'"><circle class="text-ink/35" stroke="currentColor" cx="20" cy="20" r="18" /><circle class="text-accent/60" stroke="currentColor" cx="20" cy="20" r="13" /><path class="text-ink/45" stroke="currentColor" d="M16 16h.01M24 16h.01M16 24h.01M24 24h.01" stroke-width="3.500" /><path class="text-accent/75" stroke="currentColor" d="m16 16 8 8M24 16l-8 8" /></template>
            <path v-else-if="tool.id === 'threads'" class="text-ink/35" stroke="currentColor" stroke-width="2" d="M2 7c12-8 24-8 36 0s24 8 36 0M2 23c12-8 24-8 36 0s24 8 36 0M2 39c12-8 24-8 36 0s24 8 36 0" />
            <path v-else class="text-accent/60" stroke="currentColor" d="M2 30c10 0 12-18 22-18 8 0 9 12 1 12S14 12 24 8s14 8 14 14" />
          </svg>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.bead { animation: ride ease-in-out infinite alternate; }
.bob { animation: bob 7s ease-in-out infinite alternate; }
@keyframes ride { from { top: 8%; } to { top: 88%; } }
@keyframes bob { from { transform: translateY(8px); } to { transform: translateY(-8px); } }
</style>
