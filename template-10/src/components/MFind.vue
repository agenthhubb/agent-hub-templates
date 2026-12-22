<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { fa, filterProducts } from '@templates/storefront'
import MLogo from '@/components/MLogo.vue'
import { useUi } from '@/composables/useUi'

const router = useRouter()
const { findOpen } = useUi()
const q = ref('')
const el = ref<HTMLInputElement | null>(null)
const hits = computed(() => (q.value.trim() ? filterProducts({ q: q.value }).slice(0, 8) : []))
watch(findOpen, async (v) => {
  if (!v) return
  q.value = ''
  await nextTick()
  el.value?.focus()
})
function submit() {
  findOpen.value = false
  router.push({ path: '/shop', query: q.value ? { q: q.value } : {} })
}
const route = useRoute()
watch(() => route.fullPath, () => (findOpen.value = false))
</script>

<template>
  <Teleport to="body">
    <Transition name="down">
      <div v-if="findOpen" class="fixed inset-0 z-[60] overflow-y-auto bg-bg" role="dialog" aria-label="جستجو" @keydown.esc="findOpen = false">
        <div class="frame flex h-16 items-center justify-between border-b border-rule"><MLogo /><button class="m-link text-sm" @click="findOpen = false">بستن</button></div>
        <div class="frame py-10 md:py-20">
          <form @submit.prevent="submit"><input ref="el" v-model="q" class="w-full border-b border-rule bg-transparent pb-4 text-4xl font-black outline-none placeholder:text-soft md:text-7xl" placeholder="دنبال چه می‌گردی؟" aria-label="جستجو"></form>
          <p v-if="!q" class="label mt-8">پیشنهاد: <button v-for="s in ['هدفون', 'ساعت', 'لپ‌تاپ', 'کیبورد']" :key="s" class="m-link me-3 text-fg" @click="q = s">{{ s }}</button></p>
          <ul v-else class="ruled mt-8">
            <li v-for="p in hits" :key="p.id"><RouterLink :to="`/product/${p.slug}`" class="group flex items-center gap-5 py-4"><img :src="p.image" alt="" class="size-16 object-cover"><span class="flex-1 text-lg group-hover:text-accent">{{ p.title }}</span><span class="num text-sm">{{ fa(p.price) }}</span></RouterLink></li>
            <li v-if="!hits.length" class="py-6 text-mute">نتیجه‌ای نبود. Enter بزن تا در همه کالاها جستجو شود.</li>
          </ul>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
