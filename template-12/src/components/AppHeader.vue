<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Search, ShoppingBag, Moon, Sun, UserRound, Menu, X, ChevronDown } from 'lucide-vue-next'
import { byCategory, categories, fa, filterProducts, toman, useAuth, useCart, useTheme } from '@templates/storefront'
import Logo from '@/components/Logo.vue'
import { useUi } from '@/composables/useUi'

const router = useRouter()
const { dark, toggle } = useTheme()
const cart = useCart()
const auth = useAuth()
const { cartOpen, menuOpen } = useUi()
const route = useRoute()
const cats = ref(false)
const find = ref(false)
const q = ref('')
const hits = computed(() => (q.value.trim() ? filterProducts({ q: q.value }).slice(0, 6) : []))
function submit(term = q.value) {
  find.value = false
  router.push({ path: '/shop', query: term ? { q: term } : {} })
}
watch(() => route.fullPath, () => {
  cats.value = false
  menuOpen.value = false
  find.value = false
})
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-line bg-page/90 backdrop-blur-xl">
    <div class="wrap grid h-[72px] grid-cols-[1fr_auto_1fr] items-center gap-3">
      <nav class="flex items-center gap-1 text-sm font-bold">
        <button class="icon-btn lg:hidden" aria-label="منو" @click="menuOpen = true"><Menu class="size-5" /></button>
        <RouterLink to="/shop" class="hidden rounded-full px-4 py-2 hover:bg-sunken lg:block">فروشگاه</RouterLink>
        <div class="relative hidden lg:block" @mouseleave="cats = false">
          <button class="flex items-center gap-1 rounded-full px-4 py-2 hover:bg-sunken" :class="cats && 'bg-sunken'" @mouseenter="cats = true" @click="cats = !cats">دسته‌ها<ChevronDown class="size-4 transition" :class="cats && 'rotate-180'" /></button>
          <Transition name="drop">
            <div v-if="cats" class="absolute right-0 top-full pt-2">
              <div class="card grid w-[520px] grid-cols-2 gap-1 p-3 shadow-2xl">
                <RouterLink v-for="c in categories" :key="c.slug" :to="`/shop?category=${c.slug}`" class="flex items-center gap-3 rounded-2xl p-2 hover:bg-sunken">
                  <img :src="c.image" alt="" class="arch h-12 w-10 object-cover"><span><span class="block text-sm font-bold">{{ c.title }}</span><span class="text-[11px] font-normal text-muted">{{ fa(byCategory(c.slug).length) }} کالا</span></span>
                </RouterLink>
              </div>
            </div>
          </Transition>
        </div>
        <RouterLink to="/shop?discounted=1" class="hidden rounded-full px-4 py-2 text-primary hover:bg-primary-soft lg:block">تخفیف‌ها</RouterLink>
        <RouterLink to="/blog" class="hidden rounded-full px-4 py-2 hover:bg-sunken xl:block">مجله</RouterLink>
      </nav>
      <Logo />
      <div class="flex items-center justify-end gap-1">
        <button class="icon-btn" aria-label="جستجو" @click="find = true"><Search class="size-5" /></button>
        <button class="icon-btn hidden sm:grid" :aria-label="dark ? 'حالت روشن' : 'حالت تاریک'" @click="toggle"><Sun v-if="dark" class="size-5" /><Moon v-else class="size-5" /></button>
        <RouterLink :to="auth.loggedIn.value ? '/account' : '/auth'" class="icon-btn hidden sm:grid" :aria-label="auth.loggedIn.value ? 'حساب کاربری' : 'ورود'"><UserRound class="size-5" /></RouterLink>
        <button class="btn btn-primary h-10 px-4 text-xs" aria-label="سبد خرید" @click="cartOpen = true">
          <ShoppingBag class="size-4" /><span>{{ fa(cart.count.value) }}</span>
        </button>
      </div>
    </div>
  </header>

  <Teleport to="body">
    <Transition name="fade">
      <div v-if="find" class="fixed inset-0 z-[60] bg-page/95 backdrop-blur" @keydown.esc="find = false">
        <div class="wrap max-w-3xl pt-20">
          <div class="flex items-center justify-between"><p class="text-sm font-bold text-muted">جستجو در آرکا</p><button class="icon-btn" aria-label="بستن" @click="find = false"><X class="size-5" /></button></div>
          <form class="mt-4" @submit.prevent="submit()"><input v-model="q" class="w-full border-b-2 border-primary bg-transparent py-4 text-2xl font-black outline-none placeholder:text-muted/50 md:text-4xl" placeholder="دنبال چی هستی؟" aria-label="جستجو" autofocus></form>
          <div v-if="hits.length" class="mt-6 grid gap-3 sm:grid-cols-2">
            <RouterLink v-for="p in hits" :key="p.id" :to="`/product/${p.slug}`" class="card flex items-center gap-3 p-3"><img :src="p.image" alt="" class="arch h-16 w-12 object-cover"><span class="min-w-0"><span class="line-clamp-1 text-sm font-bold">{{ p.title }}</span><span class="text-xs text-primary">{{ toman(p.price) }}</span></span></RouterLink>
          </div>
          <div v-else class="mt-6 flex flex-wrap gap-2"><button v-for="t in ['هدفون', 'ساعت هوشمند', 'لپ‌تاپ', 'گوشی', 'اسپیکر']" :key="t" class="chip" @click="submit(t)">{{ t }}</button></div>
        </div>
      </div>
    </Transition>
    <Transition name="fade"><div v-if="menuOpen" class="fixed inset-0 z-50 bg-black/40 lg:hidden" @click="menuOpen = false" /></Transition>
    <Transition name="sheet-r">
      <aside v-if="menuOpen" class="fixed inset-y-0 right-0 z-50 w-[85%] max-w-sm overflow-y-auto bg-page p-4 lg:hidden">
        <div class="mb-4 flex items-center justify-between"><Logo /><button class="icon-btn" aria-label="بستن" @click="menuOpen = false"><X class="size-5" /></button></div>
        <div class="grid grid-cols-3 gap-2">
          <RouterLink v-for="c in categories" :key="c.slug" :to="`/shop?category=${c.slug}`" class="flex flex-col items-center gap-1.5 text-center text-[11px] font-bold"><img :src="c.image" alt="" class="arch h-20 w-full object-cover">{{ c.title }}</RouterLink>
        </div>
        <div class="mt-5 space-y-1 border-t border-line pt-4 text-sm font-bold">
          <RouterLink v-for="l in [['/shop', 'فروشگاه'], ['/blog', 'مجله'], ['/compare', 'مقایسه'], ['/faq', 'سوالات متداول'], ['/contact', 'تماس با ما'], ['/about', 'درباره ما'], ['/auth', 'ورود / ثبت‌نام']]" :key="l[0]" :to="l[0]" class="block rounded-2xl px-3 py-3 hover:bg-sunken">{{ l[1] }}</RouterLink>
          <button class="block w-full rounded-2xl px-3 py-3 text-right hover:bg-sunken" @click="toggle">{{ dark ? 'حالت روشن' : 'حالت تاریک' }}</button>
        </div>
      </aside>
    </Transition>
  </Teleport>
</template>
