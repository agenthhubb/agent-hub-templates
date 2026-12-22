<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Search, ShoppingBag, Moon, Sun, UserRound, Menu, X, ChevronDown, Heart } from 'lucide-vue-next'
import { byCategory, categories, fa, filterProducts, useAuth, useCart, useTheme } from '@templates/storefront'
import PLogo from '@/components/PLogo.vue'
import { useUi } from '@/composables/useUi'

const router = useRouter()
const { dark, toggle } = useTheme()
const cart = useCart()
const auth = useAuth()
const { cartOpen, menuOpen } = useUi()
const route = useRoute()
const catsOpen = ref(false)
const q = ref('')
const focus = ref(false)
const hits = computed(() => (q.value.trim() ? filterProducts({ q: q.value }).slice(0, 5) : []))
function submit() {
  focus.value = false
  router.push({ path: '/shop', query: q.value ? { q: q.value } : {} })
}
const blur = () => setTimeout(() => (focus.value = false), 150)
watch(() => route.fullPath, () => {
  catsOpen.value = false
  menuOpen.value = false
})
</script>

<template>
  <header class="fixed inset-x-0 top-3 z-40 px-3 lg:top-5">
    <div class="glass mx-auto flex h-16 max-w-[1320px] items-center gap-2 rounded-full px-2.5 shadow-[0_18px_40px_-24px_rgb(60_40_160/.45)] md:gap-4 md:px-4">
      <button class="p-round lg:hidden" aria-label="منو" @click="menuOpen = true"><Menu class="size-5" /></button>
      <PLogo />
      <nav class="hidden items-center gap-1 text-sm font-semibold lg:flex">
        <div class="relative" @mouseenter="catsOpen = true" @mouseleave="catsOpen = false">
          <button class="flex h-10 items-center gap-1 rounded-full px-4 hover:bg-primary/10">دسته‌ها <ChevronDown class="size-4 transition" :class="catsOpen && 'rotate-180'" /></button>
          <Transition name="zoom">
            <div v-if="catsOpen" class="absolute right-0 top-full pt-3">
              <div class="glass grid w-[560px] grid-cols-2 gap-1 rounded-[1.75rem] p-3 shadow-2xl">
                <RouterLink v-for="c in categories" :key="c.slug" :to="`/shop?category=${c.slug}`" class="flex items-center gap-3 rounded-2xl p-2 hover:bg-primary/10">
                  <img :src="c.image" alt="" class="size-12 rounded-xl object-cover">
                  <span><span class="block text-sm font-bold">{{ c.title }}</span><span class="text-[11px] text-muted">{{ fa(byCategory(c.slug).length) }} کالا</span></span>
                </RouterLink>
              </div>
            </div>
          </Transition>
        </div>
        <RouterLink to="/shop?discounted=1" class="flex h-10 items-center rounded-full px-4 hover:bg-primary/10"><span class="grad-text font-black">تخفیف‌ها</span></RouterLink>
        <RouterLink to="/blog" class="flex h-10 items-center rounded-full px-4 hover:bg-primary/10">مجله</RouterLink>
        <RouterLink to="/compare" class="flex h-10 items-center rounded-full px-4 hover:bg-primary/10">مقایسه</RouterLink>
      </nav>
      <div class="relative ms-auto hidden flex-1 md:block md:max-w-xs lg:max-w-sm">
        <form @submit.prevent="submit">
          <Search class="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input v-model="q" type="search" class="h-11 w-full rounded-full bg-primary/[.06] pr-10 pl-4 text-sm outline-none transition focus:bg-card focus:ring-2 focus:ring-primary/30" placeholder="جستجوی کالا…" aria-label="جستجو" @focus="focus = true" @blur="blur">
        </form>
        <Transition name="zoom">
          <div v-if="focus && hits.length" class="glass absolute inset-x-0 top-full mt-2 rounded-3xl p-2 shadow-2xl">
            <RouterLink v-for="p in hits" :key="p.id" :to="`/product/${p.slug}`" class="flex items-center gap-3 rounded-2xl p-2 hover:bg-primary/10">
              <img :src="p.image" alt="" class="size-10 rounded-xl object-cover"><span class="line-clamp-1 flex-1 text-sm">{{ p.title }}</span>
            </RouterLink>
          </div>
        </Transition>
      </div>
      <div class="ms-auto flex items-center md:ms-0">
        <button class="p-round" :aria-label="dark ? 'حالت روشن' : 'حالت تاریک'" @click="toggle"><Sun v-if="dark" class="size-5" /><Moon v-else class="size-5" /></button>
        <RouterLink to="/account/wishlist" class="p-round hidden sm:grid" aria-label="علاقه‌مندی‌ها"><Heart class="size-5" /></RouterLink>
        <RouterLink :to="auth.loggedIn.value ? '/account' : '/auth'" class="p-round hidden sm:grid" aria-label="حساب کاربری"><UserRound class="size-5" /></RouterLink>
        <button class="p-btn p-btn-main h-11 px-4" aria-label="سبد خرید" @click="cartOpen = true">
          <ShoppingBag class="size-[18px]" /><span>{{ fa(cart.count.value) }}</span>
        </button>
      </div>
    </div>
  </header>

  <Teleport to="body">
    <Transition name="fade"><div v-if="menuOpen" class="fixed inset-0 z-50 bg-ink/30 backdrop-blur-sm lg:hidden" @click="menuOpen = false" /></Transition>
    <Transition name="zoom">
      <div v-if="menuOpen" class="glass fixed inset-x-3 top-3 z-50 max-h-[85dvh] overflow-y-auto rounded-[2rem] p-4 shadow-2xl lg:hidden">
        <div class="mb-3 flex items-center justify-between"><PLogo /><button class="p-round" aria-label="بستن" @click="menuOpen = false"><X class="size-5" /></button></div>
        <form class="relative mb-4" @submit.prevent="submit(); menuOpen = false">
          <Search class="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input v-model="q" class="p-input pr-10" placeholder="جستجوی کالا…" aria-label="جستجو">
        </form>
        <div class="grid grid-cols-3 gap-2">
          <RouterLink v-for="c in categories" :key="c.slug" :to="`/shop?category=${c.slug}`" class="flex flex-col items-center gap-1.5 rounded-2xl bg-card/60 p-2 text-center text-[11px] font-bold">
            <img :src="c.image" alt="" class="aspect-square w-full rounded-xl object-cover">{{ c.title }}
          </RouterLink>
        </div>
        <div class="mt-4 grid grid-cols-2 gap-2 text-sm font-bold">
          <RouterLink v-for="l in [['/blog','مجله'],['/compare','مقایسه'],['/faq','سوالات'],['/contact','تماس'],['/about','درباره پرتو'],['/auth','ورود / ثبت‌نام']]" :key="l[0]" :to="l[0]" class="rounded-2xl bg-card/60 p-3.5">{{ l[1] }}</RouterLink>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
