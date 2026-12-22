<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { CornerDownLeft, Hash, Box } from 'lucide-vue-next'
import { brands, byTag, categories, filterProducts, toman } from '@templates/storefront'
import { useUi } from '@/composables/useUi'

const router = useRouter()
const { cmdOpen } = useUi()
const q = ref('')
const idx = ref(0)
const input = ref<HTMLInputElement | null>(null)
type Hit = { kind: 'p' | 'c' | 'b'; label: string; sub: string; to: string; img?: string }
const hits = computed<Hit[]>(() => {
  const s = q.value.trim().toLowerCase()
  const ps = (s ? filterProducts({ q: s }) : byTag('bestseller')).slice(0, 6).map<Hit>((p) => ({ kind: 'p', label: p.title, sub: toman(p.price), to: `/product/${p.slug}`, img: p.image }))
  const cs = categories.filter((c) => !s || c.title.includes(s) || c.en.toLowerCase().includes(s)).slice(0, s ? 3 : 0).map<Hit>((c) => ({ kind: 'c', label: c.title, sub: 'دسته', to: `/shop?category=${c.slug}` }))
  const bs = brands.filter((b) => s && (b.title.includes(s) || b.en.toLowerCase().includes(s))).map<Hit>((b) => ({ kind: 'b', label: b.title, sub: 'برند', to: `/shop?brand=${b.slug}` }))
  return [...cs, ...bs, ...ps]
})
watch(cmdOpen, async (v) => {
  if (!v) return
  q.value = ''
  idx.value = 0
  await nextTick()
  input.value?.focus()
})
watch(q, () => (idx.value = 0))
function go(h?: Hit) {
  cmdOpen.value = false
  if (h) router.push(h.to)
  else if (q.value) router.push({ path: '/shop', query: { q: q.value } })
}
function key(e: KeyboardEvent) {
  if (e.key === 'ArrowDown') idx.value = Math.min(hits.value.length - 1, idx.value + 1)
  else if (e.key === 'ArrowUp') idx.value = Math.max(0, idx.value - 1)
  else if (e.key === 'Enter') go(hits.value[idx.value])
  else if (e.key === 'Escape') cmdOpen.value = false
  else return
  e.preventDefault()
}
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="cmdOpen" class="fixed inset-0 z-[60] bg-black/60 p-3 pt-[12vh] backdrop-blur-sm" @click.self="cmdOpen = false">
        <div class="panel glow mx-auto max-w-2xl overflow-hidden" role="dialog" aria-label="جستجو">
          <div class="flex items-center gap-3 border-b border-edge px-4">
            <span class="mono text-volt">&gt;</span>
            <input ref="input" v-model="q" class="h-14 flex-1 bg-transparent text-base outline-none" placeholder="نام کالا، برند یا دسته را تایپ کن…" aria-label="جستجو" @keydown="key">
            <kbd class="mono rounded border border-edge px-1.5 text-[10px] text-dim">ESC</kbd>
          </div>
          <p class="kicker px-4 pt-3">{{ q ? `// ${hits.length} نتیجه` : '// پرفروش‌ها' }}</p>
          <ul class="max-h-[55vh] overflow-y-auto p-2">
            <li v-for="(h, i) in hits" :key="h.to">
              <button class="flex w-full items-center gap-3 rounded-lg p-2 text-right" :class="i === idx && 'bg-volt/10 text-volt'" @mouseenter="idx = i" @click="go(h)">
                <img v-if="h.img" :src="h.img" alt="" class="size-10 rounded-md object-cover">
                <span v-else class="grid size-10 place-items-center rounded-md bg-panel-2"><Hash v-if="h.kind === 'c'" class="size-4" /><Box v-else class="size-4" /></span>
                <span class="line-clamp-1 flex-1 text-sm font-semibold">{{ h.label }}</span>
                <span class="mono text-[11px] text-dim">{{ h.sub }}</span>
                <CornerDownLeft v-if="i === idx" class="size-4" />
              </button>
            </li>
            <li v-if="q && !hits.length" class="mono p-6 text-center text-sm text-dim">NO MATCH — Enter برای جستجوی کامل</li>
          </ul>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
