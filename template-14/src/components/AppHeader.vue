<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Search, ShoppingBag, Moon, Sun, UserRound, Menu, X } from 'lucide-vue-next'
import { byCategory, categories, fa, filterProducts, getCategory, toman, useAuth, useCart, useTheme } from '@templates/storefront'
import Logo from '@/components/Logo.vue'
import { useUi } from '@/composables/useUi'

const router = useRouter()
const { dark, toggle } = useTheme()
const cart = useCart()
const auth = useAuth()
const { cartOpen, menuOpen } = useUi()
const route = useRoute()
const hover = ref<string | null>(null)
const q = ref('')
const focus = ref(false)
const hits = computed(() => (q.value.trim() ? filterProducts({ q: q.value }).slice(0, 5) : []))
function submit(term = q.value) {
  focus.value = false
  router.push({ path: '/shop', query: term ? { q: term } : {} })
}
const blur = () => setTimeout(() => (focus.value = false), 150)
watch(() => route.fullPath, () => {
  hover.value = null
  menuOpen.value = false
})
const navCats = categories.slice(0, 7)
const cur = computed(() => (hover.value ? getCategory(hover.value) : null))
</script>

<template>
  <div class="bg-deep text-[11px] text-white/80"><div class="wrap flex h-9 items-center justify-center gap-2 md:justify-between"><p><span class="text-accent">◆</span> ارسال رایگان برای خریدهای بالای ۵ میلیون تومان</p><p class="hidden gap-5 md:flex"><RouterLink to="/blog" class="hover:text-accent">مجله ساتیا</RouterLink><RouterLink to="/faq" class="hover:text-accent">راهنمای خرید</RouterLink><span dir="ltr">۰۲۱-۹۱۰۰۰۰۰۰</span></p></div></div>
  <header class="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur-xl" @mouseleave="hover = null">
    <div class="wrap grid h-[72px] grid-cols-[1fr_auto_1fr] items-center gap-4">
      <div class="flex items-center gap-2">
        <button class="icon-btn lg:hidden" aria-label="منو" @click="menuOpen = true"><Menu class="size-5" /></button>
        <form class="relative hidden w-full max-w-xs md:block" @submit.prevent="submit()">
          <Search class="pointer-events-none absolute right-0 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input v-model="q" type="search" class="h-10 w-full border-b border-line bg-transparent pr-7 text-sm outline-none transition focus:border-accent" placeholder="جستجو در ساتیا" aria-label="جستجو" @focus="focus = true" @blur="blur">
          <Transition name="drop">
            <div v-if="focus && hits.length" class="card absolute inset-x-0 top-full mt-2 p-2 shadow-2xl">
              <RouterLink v-for="p in hits" :key="p.id" :to="`/product/${p.slug}`" class="flex items-center gap-3 rounded-lg p-2 hover:bg-sunken"><img :src="p.image" alt="" class="size-10 rounded-md object-cover"><span class="line-clamp-1 flex-1 text-xs">{{ p.title }}</span></RouterLink>
            </div>
          </Transition>
        </form>
      </div>
      <Logo />
      <div class="flex items-center justify-end gap-1">
        <RouterLink to="/shop" class="icon-btn md:hidden" aria-label="جستجو"><Search class="size-5" /></RouterLink>
        <button class="icon-btn" :aria-label="dark ? 'حالت روشن' : 'حالت تاریک'" @click="toggle"><Sun v-if="dark" class="size-5" /><Moon v-else class="size-5" /></button>
        <RouterLink :to="auth.loggedIn.value ? '/account' : '/auth'" class="hidden items-center gap-2 px-2 text-xs font-bold hover:text-accent sm:flex"><UserRound class="size-5" />{{ auth.loggedIn.value ? auth.user.value?.name : 'ورود' }}</RouterLink>
        <button class="icon-btn relative" aria-label="سبد خرید" @click="cartOpen = true">
          <ShoppingBag class="size-5" />
          <span v-if="cart.count.value" class="absolute -top-0.5 left-0 grid min-w-5 place-items-center rounded-full bg-accent px-1 text-[10px] font-black text-deep">{{ fa(cart.count.value) }}</span>
        </button>
      </div>
    </div>
    <nav class="hidden border-t border-line lg:block" aria-label="دسته‌ها">
      <ul class="wrap flex h-11 items-center justify-center gap-8 text-[13px] font-semibold">
        <li v-for="c in navCats" :key="c.slug"><RouterLink :to="`/shop?category=${c.slug}`" class="relative py-3 transition hover:text-accent" :class="hover === c.slug && 'text-accent'" @mouseenter="hover = c.slug">{{ c.title }}<span class="absolute inset-x-0 -bottom-px h-px origin-center bg-accent transition" :class="hover === c.slug ? 'scale-x-100' : 'scale-x-0'" /></RouterLink></li>
        <li><RouterLink to="/categories" class="py-3 text-muted hover:text-accent" @mouseenter="hover = null">همه</RouterLink></li>
        <li><RouterLink to="/shop?discounted=1" class="py-3 text-hot" @mouseenter="hover = null">حراج</RouterLink></li>
      </ul>
    </nav>
    <Transition name="drop">
      <div v-if="cur" class="absolute inset-x-0 top-full hidden border-b border-line bg-surface shadow-2xl lg:block">
        <div class="wrap grid grid-cols-[260px_1fr] gap-8 py-8">
          <RouterLink :to="`/shop?category=${cur.slug}`" class="group relative overflow-hidden rounded-xl"><img :src="cur.image" :alt="cur.title" class="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"><span class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/90 p-4 text-white"><span class="kicker block">{{ cur.en }}</span><b>همه {{ cur.title }}</b></span></RouterLink>
          <div class="grid grid-cols-4 gap-5">
            <RouterLink v-for="p in byCategory(cur.slug).slice(0, 4)" :key="p.id" :to="`/product/${p.slug}`" class="group"><img :src="p.image" alt="" class="aspect-square w-full rounded-lg object-cover"><p class="mt-2 line-clamp-2 text-xs font-semibold leading-5 group-hover:text-accent">{{ p.title }}</p><p class="mt-1 text-xs text-muted">{{ toman(p.price) }}</p></RouterLink>
          </div>
        </div>
      </div>
    </Transition>
  </header>

  <Teleport to="body">
    <Transition name="fade"><div v-if="menuOpen" class="fixed inset-0 z-50 bg-black/50 lg:hidden" @click="menuOpen = false" /></Transition>
    <Transition name="sheet-r">
      <aside v-if="menuOpen" class="fixed inset-y-0 right-0 z-50 w-[85%] max-w-sm overflow-y-auto bg-surface p-5 lg:hidden">
        <div class="mb-6 flex items-center justify-between"><Logo /><button class="icon-btn" aria-label="بستن" @click="menuOpen = false"><X class="size-5" /></button></div>
        <p class="kicker mb-3">Categories</p>
        <RouterLink v-for="c in categories" :key="c.slug" :to="`/shop?category=${c.slug}`" class="flex items-center justify-between border-b border-line py-3.5 text-sm font-semibold">{{ c.title }}<span class="text-[11px] text-muted" dir="ltr">{{ c.en }}</span></RouterLink>
        <p class="kicker mb-3 mt-8">Satia</p>
        <RouterLink v-for="l in [['/blog', 'مجله'], ['/compare', 'مقایسه'], ['/faq', 'سوالات متداول'], ['/contact', 'تماس با ما'], ['/about', 'درباره ما'], ['/auth', 'ورود / ثبت‌نام']]" :key="l[0]" :to="l[0]" class="block py-2.5 text-sm text-muted">{{ l[1] }}</RouterLink>
      </aside>
    </Transition>
  </Teleport>
</template>
