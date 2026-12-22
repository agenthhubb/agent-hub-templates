<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Search, ShoppingBag, UserRound, Moon, Sun, Menu, X, Heart, ArrowUpLeft, Command } from 'lucide-vue-next'
import { brands, byCategory, categories, fa, getCategory, products, toman, useAuth, useCart, useTheme } from '@templates/storefront'
import MiniCart from '@/components/MiniCart.vue'
import ZLogo from '@/components/ZLogo.vue'
import { useUi } from '@/composables/useUi'

const { dark, toggle } = useTheme()
const cart = useCart()
const auth = useAuth()
const { searchOpen, menuOpen, miniCart } = useUi()
const route = useRoute()

const mega = ref<string | null>(null)
const nav = [
  { key: 'tech', label: 'دیجیتال', cats: ['mobile', 'laptop', 'tablet', 'watch'] },
  { key: 'audio', label: 'صدا', cats: ['audio', 'speaker'] },
  { key: 'play', label: 'سرگرمی', cats: ['gaming', 'camera'] },
  { key: 'desk', label: 'میز کار', cats: ['accessory', 'office'] },
]
const megaData = computed(() => nav.find((n) => n.key === mega.value))
const megaProducts = computed(() => (megaData.value ? products.filter((p) => megaData.value!.cats.includes(p.category)).slice(0, 3) : []))
watch(() => route.fullPath, () => {
  mega.value = null
  menuOpen.value = false
  miniCart.value = false
})
onMounted(() => {
  const onKey = (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault()
      searchOpen.value = true
    }
  }
  window.addEventListener('keydown', onKey)
  onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
})
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-line bg-page/85 backdrop-blur-xl" @mouseleave="mega = null">
    <div class="wrap flex h-[68px] items-center gap-4">
      <button class="z-icon lg:hidden" aria-label="منو" @click="menuOpen = true"><Menu class="size-5" /></button>
      <ZLogo />

      <nav class="mx-6 hidden h-full items-stretch gap-1 lg:flex">
        <button v-for="n in nav" :key="n.key" class="relative px-4 text-sm font-bold transition" :class="mega === n.key ? 'text-ink' : 'text-muted hover:text-ink'" @mouseenter="mega = n.key" @click="mega = mega === n.key ? null : n.key">
          {{ n.label }}
          <span class="absolute inset-x-4 bottom-0 h-[3px] origin-center rounded-t-full bg-ink transition-transform" :class="mega === n.key ? 'scale-x-100' : 'scale-x-0'" />
        </button>
        <RouterLink to="/shop?discounted=1" class="flex items-center px-4 text-sm font-bold" @mouseenter="mega = null"><span class="rounded-full bg-lime px-3 py-1 text-[#121212]">حراج</span></RouterLink>
        <RouterLink to="/blog" class="flex items-center px-4 text-sm font-bold text-muted hover:text-ink" @mouseenter="mega = null">ژورنال</RouterLink>
      </nav>

      <button class="ms-auto hidden h-11 w-72 items-center gap-2 rounded-full border-[1.5px] border-line px-4 text-sm text-muted transition hover:border-ink md:flex xl:w-80" @click="searchOpen = true">
        <Search class="size-4" /> جستجو در زیگ…
        <kbd class="ms-auto flex items-center gap-0.5 rounded-md bg-soft px-1.5 py-0.5 text-[10px] font-bold" dir="ltr"><Command class="size-3" />K</kbd>
      </button>

      <div class="flex items-center md:ms-0" :class="'ms-auto md:ms-0'">
        <button class="z-icon md:hidden" aria-label="جستجو" @click="searchOpen = true"><Search class="size-5" /></button>
        <button class="z-icon" :aria-label="dark ? 'حالت روشن' : 'حالت تاریک'" @click="toggle"><Sun v-if="dark" class="size-5" /><Moon v-else class="size-5" /></button>
        <RouterLink to="/account/wishlist" class="z-icon hidden sm:grid" aria-label="علاقه‌مندی‌ها"><Heart class="size-5" /></RouterLink>
        <RouterLink :to="auth.loggedIn.value ? '/account' : '/auth'" class="z-icon hidden sm:grid" aria-label="حساب کاربری"><UserRound class="size-5" /></RouterLink>
        <div class="relative">
          <button class="relative flex h-11 items-center gap-2 rounded-full bg-ink pl-4 pr-3 text-sm font-bold text-page" aria-label="سبد خرید" @click="miniCart = !miniCart">
            <ShoppingBag class="size-[18px]" />
            <span>{{ fa(cart.count.value) }}</span>
          </button>
          <Transition name="pop">
            <MiniCart v-if="miniCart" class="absolute left-0 top-full mt-3" />
          </Transition>
        </div>
      </div>
    </div>

    <!-- mega panel -->
    <Transition name="pop">
      <div v-if="megaData" class="absolute inset-x-0 top-full hidden border-b border-line bg-page lg:block">
        <div class="wrap grid grid-cols-12 gap-8 py-8">
          <div class="col-span-3 space-y-1">
            <p class="eyebrow mb-3">دسته‌ها</p>
            <RouterLink v-for="slug in megaData.cats" :key="slug" :to="`/shop?category=${slug}`" class="group flex items-center justify-between rounded-xl py-2 text-2xl font-black transition hover:text-violet">
              {{ getCategory(slug)?.title }}
              <ArrowUpLeft class="size-5 opacity-0 transition group-hover:opacity-100" />
            </RouterLink>
          </div>
          <div class="col-span-2">
            <p class="eyebrow mb-3">برندها</p>
            <ul class="space-y-2 text-sm">
              <li v-for="b in brands.slice(0, 6)" :key="b.slug"><RouterLink :to="`/shop?brand=${b.slug}`" class="text-muted hover:text-ink">{{ b.title }}</RouterLink></li>
            </ul>
          </div>
          <div class="col-span-7 grid grid-cols-3 gap-4">
            <RouterLink v-for="p in megaProducts" :key="p.id" :to="`/product/${p.slug}`" class="group">
              <div class="aspect-[4/5] overflow-hidden rounded-2xl bg-soft"><img :src="p.image" :alt="p.title" class="size-full object-cover transition duration-500 group-hover:scale-105"></div>
              <p class="mt-2 line-clamp-1 text-sm font-bold">{{ p.en }}</p>
              <p class="text-xs text-muted">{{ toman(p.price) }}</p>
            </RouterLink>
          </div>
        </div>
      </div>
    </Transition>
  </header>

  <!-- mobile menu: full screen -->
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="menuOpen" class="fixed inset-0 z-[60] flex flex-col bg-page lg:hidden">
        <div class="wrap flex h-[68px] items-center justify-between border-b border-line">
          <ZLogo />
          <button class="z-icon" aria-label="بستن" @click="menuOpen = false"><X class="size-6" /></button>
        </div>
        <div class="wrap flex-1 overflow-y-auto py-6">
          <RouterLink v-for="c in categories" :key="c.slug" :to="`/shop?category=${c.slug}`" class="flex items-center justify-between border-b border-line py-4 text-2xl font-black" @click="menuOpen = false">
            {{ c.title }} <span class="text-xs font-bold text-muted">{{ fa(byCategory(c.slug).length) }}</span>
          </RouterLink>
          <div class="mt-8 grid grid-cols-2 gap-3 text-sm font-bold">
            <RouterLink v-for="l in [['/blog','ژورنال'],['/compare','مقایسه'],['/faq','پرسش‌ها'],['/contact','تماس'],['/about','درباره زیگ'],['/auth','ورود / ثبت‌نام']]" :key="l[0]" :to="l[0]" class="z-panel p-4" @click="menuOpen = false">{{ l[1] }}</RouterLink>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
