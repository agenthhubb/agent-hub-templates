<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Search, ShoppingCart, Moon, Sun, UserRound, Menu, X, ChevronLeft, LayoutGrid } from 'lucide-vue-next'
import { DynIcon, byCategory, categories, fa, filterProducts, getBrand, getCategory, toman, useAuth, useCart, useTheme } from '@templates/storefront'
import Logo from '@/components/Logo.vue'
import { useUi } from '@/composables/useUi'

const router = useRouter()
const { dark, toggle } = useTheme()
const cart = useCart()
const auth = useAuth()
const { cartOpen, menuOpen } = useUi()
const route = useRoute()
const mega = ref(false)
const cat = ref(categories[0]!.slug)
const q = ref('')
const focus = ref(false)
const hits = computed(() => (q.value.trim() ? filterProducts({ q: q.value }).slice(0, 6) : []))
const popular = ['هدفون', 'ساعت هوشمند', 'لپ‌تاپ', 'گوشی']
function submit(term = q.value) {
  focus.value = false
  router.push({ path: '/shop', query: term ? { q: term } : {} })
}
const blur = () => setTimeout(() => (focus.value = false), 150)
watch(() => route.fullPath, () => {
  mega.value = false
  menuOpen.value = false
})
const brandsOf = (slug: string) => [...new Set(byCategory(slug).map((p) => p.brand))].map((b) => getBrand(b)!)
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur-xl">
    <div class="wrap flex h-[68px] items-center gap-3 lg:gap-6">
      <button class="icon-btn lg:hidden" aria-label="منو" @click="menuOpen = true"><Menu class="size-5" /></button>
      <Logo />
      <div class="relative ms-auto flex-1 md:ms-6 md:max-w-2xl">
        <form class="hidden md:block" @submit.prevent="submit()">
          <Search class="pointer-events-none absolute right-4 top-1/2 size-[18px] -translate-y-1/2 text-muted" />
          <input v-model="q" type="search" class="h-11 w-full rounded-xl bg-sunken pl-4 pr-11 text-sm outline-none ring-primary/30 transition focus:bg-surface focus:ring-2" placeholder="دنبال چی هستی؟" aria-label="جستجو" @focus="focus = true" @blur="blur">
        </form>
        <Transition name="drop">
          <div v-if="focus" class="card absolute inset-x-0 top-full mt-2 p-3 shadow-2xl">
            <template v-if="hits.length">
              <RouterLink v-for="p in hits" :key="p.id" :to="`/product/${p.slug}`" class="flex items-center gap-3 rounded-xl p-2 hover:bg-sunken"><img :src="p.image" alt="" class="size-10 rounded-lg object-cover"><span class="line-clamp-1 flex-1 text-sm">{{ p.title }}</span><span class="text-xs text-muted">{{ fa(p.price) }}</span></RouterLink>
            </template>
            <div v-else><p class="mb-2 text-xs font-bold text-muted">جستجوهای پرطرفدار</p><div class="flex flex-wrap gap-2"><button v-for="t in popular" :key="t" class="chip" @mousedown.prevent="submit(t)">{{ t }}</button></div></div>
          </div>
        </Transition>
      </div>
      <div class="flex items-center gap-1">
        <RouterLink to="/shop" class="icon-btn md:hidden" aria-label="جستجو"><Search class="size-5" /></RouterLink>
        <button class="icon-btn" :aria-label="dark ? 'حالت روشن' : 'حالت تاریک'" @click="toggle"><Sun v-if="dark" class="size-5" /><Moon v-else class="size-5" /></button>
        <button class="icon-btn relative" aria-label="سبد خرید" @click="cartOpen = true">
          <ShoppingCart class="size-5" />
          <span v-if="cart.count.value" class="absolute -top-0.5 left-0 grid min-w-5 place-items-center rounded-full border-2 border-surface bg-primary px-1 text-[10px] font-black text-white">{{ fa(cart.count.value) }}</span>
        </button>
        <RouterLink :to="auth.loggedIn.value ? '/account' : '/auth'" class="btn btn-line hidden h-10 px-3 text-xs sm:inline-flex"><UserRound class="size-4" />{{ auth.loggedIn.value ? auth.user.value?.name : 'ورود به حساب' }}</RouterLink>
      </div>
    </div>
    <div class="wrap hidden h-12 items-center gap-1 border-t border-line text-sm lg:flex">
      <div class="relative" @mouseleave="mega = false">
        <button class="flex h-9 items-center gap-2 rounded-xl px-3 text-sm font-bold hover:bg-sunken" :class="mega && 'bg-sunken'" @mouseenter="mega = true" @click="mega = !mega"><LayoutGrid class="size-[18px]" />همه دسته‌ها</button>
        <Transition name="drop">
          <div v-if="mega" class="absolute right-0 top-full pt-2">
            <div class="card flex w-[760px] overflow-hidden shadow-2xl">
              <ul class="w-56 shrink-0 border-l border-line bg-sunken/60 py-2">
                <li v-for="c in categories" :key="c.slug">
                  <RouterLink :to="`/shop?category=${c.slug}`" class="flex items-center gap-2.5 px-4 py-2.5 text-sm font-semibold" :class="cat === c.slug ? 'bg-surface text-primary' : 'hover:text-primary'" @mouseenter="cat = c.slug"><DynIcon :name="c.icon" class="size-4" />{{ c.title }}<ChevronLeft v-if="cat === c.slug" class="ms-auto size-4" /></RouterLink>
                </li>
              </ul>
              <div class="flex-1 p-5">
                <RouterLink :to="`/shop?category=${cat}`" class="mb-4 flex items-center gap-1 text-sm font-bold text-primary">همه کالاهای {{ getCategory(cat)?.title }}<ChevronLeft class="size-4" /></RouterLink>
                <p class="mb-2 text-xs font-bold text-muted">برندها</p>
                <div class="mb-5 flex flex-wrap gap-2"><RouterLink v-for="b in brandsOf(cat)" :key="b.slug" :to="`/shop?category=${cat}&brand=${b.slug}`" class="chip">{{ b.title }}</RouterLink></div>
                <p class="mb-2 text-xs font-bold text-muted">پیشنهاد ما</p>
                <div class="grid grid-cols-3 gap-3">
                  <RouterLink v-for="p in byCategory(cat).slice(0, 3)" :key="p.id" :to="`/product/${p.slug}`" class="rounded-2xl bg-sunken p-2 text-xs hover:ring-2 hover:ring-primary/30"><img :src="p.image" alt="" class="aspect-square w-full rounded-xl object-cover"><p class="mt-2 line-clamp-1 font-semibold">{{ p.title }}</p><p class="mt-0.5 text-muted">{{ toman(p.price) }}</p></RouterLink>
                </div>
              </div>
            </div>
          </div>
        </Transition>
      </div>
      <span class="mx-2 h-5 w-px bg-line" />
      <RouterLink v-for="c in categories.slice(0, 6)" :key="c.slug" :to="`/shop?category=${c.slug}`" class="rounded-lg px-3 py-1.5 font-semibold text-muted transition hover:bg-primary-soft hover:text-primary">{{ c.title }}</RouterLink>
      <RouterLink to="/shop?discounted=1" class="ms-auto flex items-center gap-1.5 rounded-lg bg-hot/10 px-3 py-1.5 font-bold text-hot"><span class="size-1.5 animate-pulse rounded-full bg-hot" />تخفیف‌های امروز</RouterLink>
      <RouterLink to="/blog" class="rounded-lg px-3 py-1.5 font-semibold text-muted hover:text-primary">مجله</RouterLink>
    </div>
  </header>

  <Teleport to="body">
    <Transition name="fade"><div v-if="menuOpen" class="fixed inset-0 z-50 bg-black/40 lg:hidden" @click="menuOpen = false" /></Transition>
    <Transition name="sheet-r">
      <aside v-if="menuOpen" class="fixed inset-y-0 right-0 z-50 w-[85%] max-w-sm overflow-y-auto bg-surface p-4 lg:hidden">
        <div class="mb-4 flex items-center justify-between"><Logo /><button class="icon-btn" aria-label="بستن" @click="menuOpen = false"><X class="size-5" /></button></div>
        <form class="relative mb-4" @submit.prevent="submit()"><Search class="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" /><input v-model="q" class="input pr-10" placeholder="دنبال چی هستی؟" aria-label="جستجو"></form>
        <p class="mb-2 text-xs font-bold text-muted">دسته‌بندی‌ها</p>
        <RouterLink v-for="c in categories" :key="c.slug" :to="`/shop?category=${c.slug}`" class="flex items-center gap-3 rounded-xl px-2 py-2.5 text-sm font-semibold hover:bg-sunken"><span class="grid size-9 place-items-center rounded-lg bg-primary-soft text-primary"><DynIcon :name="c.icon" class="size-4" /></span>{{ c.title }}</RouterLink>
        <div class="mt-4 grid grid-cols-2 gap-2 border-t border-line pt-4 text-sm font-semibold">
          <RouterLink v-for="l in [['/blog', 'مجله'], ['/compare', 'مقایسه'], ['/faq', 'سوالات متداول'], ['/contact', 'تماس با ما'], ['/about', 'درباره ما'], ['/auth', 'ورود / ثبت‌نام']]" :key="l[0]" :to="l[0]" class="rounded-xl bg-sunken p-3">{{ l[1] }}</RouterLink>
        </div>
      </aside>
    </Transition>
  </Teleport>
</template>
