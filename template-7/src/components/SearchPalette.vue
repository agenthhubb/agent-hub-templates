<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { Search, ArrowUpLeft, CornerDownLeft, Clock, X } from 'lucide-vue-next'
import { categories, fa, filterProducts, getCategory } from '@templates/storefront'
import { useUi } from '@/composables/useUi'

const router = useRouter()
const { searchOpen } = useUi()
const q = ref('')
const input = ref<HTMLInputElement | null>(null)
const sel = ref(0)
const results = computed(() => (q.value.trim() ? filterProducts({ q: q.value }).slice(0, 6) : []))
const catHits = computed(() => (q.value.trim() ? categories.filter((c) => c.title.includes(q.value)) : []))
const popular = ['هدفون', 'لپ‌تاپ', 'ساعت', 'کیبورد', 'اسپیکر']

watch(searchOpen, (v) => {
  if (v) nextTick(() => input.value?.focus())
  else q.value = ''
})
watch(q, () => (sel.value = 0))
function go(to: string | object) {
  searchOpen.value = false
  router.push(to as string)
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') searchOpen.value = false
  if (e.key === 'ArrowDown') sel.value = Math.min(results.value.length - 1, sel.value + 1)
  if (e.key === 'ArrowUp') sel.value = Math.max(0, sel.value - 1)
  if (e.key === 'Enter') {
    const p = results.value[sel.value]
    go(p ? `/product/${p.slug}` : { path: '/shop', query: { q: q.value } })
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="searchOpen" class="fixed inset-0 z-[70] bg-black/50 p-4 pt-[10vh] backdrop-blur-md" @click.self="searchOpen = false">
        <div class="z-panel mx-auto max-w-2xl overflow-hidden shadow-2xl" role="dialog" aria-label="جستجو">
          <div class="flex items-center gap-3 border-b border-line px-5">
            <Search class="size-5 text-muted" />
            <input ref="input" v-model="q" class="h-16 flex-1 bg-transparent text-lg font-bold outline-none placeholder:font-normal placeholder:text-muted" placeholder="محصول، برند یا دسته…" @keydown="onKey">
            <button class="z-icon size-9" aria-label="بستن" @click="searchOpen = false"><X class="size-4" /></button>
          </div>
          <div class="max-h-[60vh] overflow-y-auto p-3">
            <template v-if="!q.trim()">
              <p class="eyebrow px-2 pb-2 pt-1">جستجوهای داغ</p>
              <div class="flex flex-wrap gap-2 px-2">
                <button v-for="t in popular" :key="t" class="z-pill" @click="q = t"><Clock class="size-3.5 text-muted" /> {{ t }}</button>
              </div>
              <p class="eyebrow px-2 pb-2 pt-6">دسته‌ها</p>
              <div class="grid grid-cols-2 gap-1 sm:grid-cols-3">
                <button v-for="c in categories.slice(0, 6)" :key="c.slug" class="flex items-center gap-3 rounded-xl p-2 text-right text-sm font-bold hover:bg-soft" @click="go(`/shop?category=${c.slug}`)">
                  <img :src="c.image" alt="" class="size-10 rounded-lg object-cover"> {{ c.title }}
                </button>
              </div>
            </template>
            <template v-else>
              <button v-for="c in catHits" :key="c.slug" class="flex w-full items-center gap-3 rounded-xl p-3 text-right text-sm hover:bg-soft" @click="go(`/shop?category=${c.slug}`)">
                <span class="z-tag bg-soft">دسته</span> {{ c.title }}
              </button>
              <button v-for="(p, i) in results" :key="p.id" class="flex w-full items-center gap-3 rounded-xl p-2 text-right" :class="i === sel ? 'bg-soft' : ''" @mouseenter="sel = i" @click="go(`/product/${p.slug}`)">
                <img :src="p.image" alt="" class="size-12 rounded-lg object-cover">
                <span class="min-w-0 flex-1"><span class="line-clamp-1 text-sm font-bold">{{ p.title }}</span><span class="text-xs text-muted">{{ getCategory(p.category)?.title }}</span></span>
                <span class="text-sm font-black">{{ fa(p.price) }}</span>
                <CornerDownLeft v-if="i === sel" class="size-4 text-muted" />
              </button>
              <p v-if="!results.length && !catHits.length" class="py-10 text-center text-sm text-muted">نتیجه‌ای برای «{{ q }}» پیدا نشد.</p>
              <button v-else class="mt-2 flex w-full items-center justify-center gap-1 rounded-xl bg-lime p-3 text-sm font-bold text-[#121212]" @click="go({ path: '/shop', query: { q } })">همه نتایج <ArrowUpLeft class="size-4" /></button>
            </template>
          </div>
          <div class="hidden items-center gap-4 border-t border-line px-5 py-3 text-[11px] text-muted sm:flex">
            <span><kbd class="rounded bg-soft px-1.5">↑↓</kbd> جابه‌جایی</span><span><kbd class="rounded bg-soft px-1.5">Enter</kbd> انتخاب</span><span><kbd class="rounded bg-soft px-1.5">Esc</kbd> بستن</span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
