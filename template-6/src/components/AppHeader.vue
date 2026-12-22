<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Menu, Search, Moon, Sun, ShoppingCart, UserRound, ChevronLeft, X, Heart, GitCompareArrows, Flame, BadgePercent, Newspaper } from 'lucide-vue-next'
import { DynIcon, brands, byCategory, categories, fa, filterProducts, getCategory, toman, useAuth, useCart, useTheme } from '@templates/storefront'
import Logo from '@/components/Logo.vue'
import { useUi } from '@/composables/useUi'

const router = useRouter()
const { dark, toggle } = useTheme()
const cart = useCart()
const auth = useAuth()
const { cartOpen, menuOpen } = useUi()
const route = useRoute()

const megaOpen = ref(false)
const activeCat = ref(categories[0]!.slug)
const activeProducts = computed(() => byCategory(activeCat.value).slice(0, 4))

// Search with live suggestions
const q = ref('')
const searchFocused = ref(false)
const suggestions = computed(() => (q.value.trim().length < 1 ? [] : filterProducts({ q: q.value }).slice(0, 5)))
const trending = ['هدفون بی‌سیم', 'لپ‌تاپ', 'ساعت هوشمند', 'کنسول']
function onBlur() {
  setTimeout(() => (searchFocused.value = false), 150)
}
function submitSearch(term = q.value) {
  searchFocused.value = false
  router.push({ path: '/shop', query: term ? { q: term } : {} })
}

const scrolled = ref(false)
onMounted(() => {
  const onScroll = () => (scrolled.value = window.scrollY > 8)
  window.addEventListener('scroll', onScroll, { passive: true })
  onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
})
watch(() => route.fullPath, () => {
  megaOpen.value = false
  menuOpen.value = false
  searchFocused.value = false
})
</script>

<template>
  <header class="sticky top-0 z-40 border-b bg-card/90 backdrop-blur-xl transition-shadow" :class="scrolled ? 'border-line shadow-[0_6px_24px_-12px_rgb(0_0_0/.12)]' : 'border-transparent'">
    <div class="container-x flex h-[72px] items-center gap-3 lg:gap-6">
      <button class="btn btn-ghost btn-icon lg:hidden" aria-label="منو" @click="menuOpen = true"><Menu class="size-5" /></button>
      <Logo />

      <!-- Categories mega menu -->
      <div class="relative hidden lg:block" @mouseenter="megaOpen = true" @mouseleave="megaOpen = false">
        <button class="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold hover:bg-ink/5" :aria-expanded="megaOpen">
          <Menu class="size-5" /> دسته‌بندی‌ها
        </button>
        <Transition name="fade">
          <div v-if="megaOpen" class="absolute right-0 top-full w-[760px] pt-3">
            <div class="card flex overflow-hidden shadow-2xl shadow-black/10">
              <ul class="w-60 shrink-0 border-l border-line bg-page/60 p-2">
                <li v-for="c in categories" :key="c.slug">
                  <RouterLink
                    :to="{ path: '/shop', query: { category: c.slug } }"
                    class="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition"
                    :class="activeCat === c.slug ? 'bg-card font-semibold text-brand-600 shadow-sm' : 'hover:bg-card/70'"
                    @mouseenter="activeCat = c.slug"
                  >
                    <DynIcon :name="c.icon" class="size-[18px]" />
                    <span class="flex-1">{{ c.title }}</span>
                    <ChevronLeft class="size-4 opacity-40" />
                  </RouterLink>
                </li>
              </ul>
              <div class="flex-1 p-5">
                <div class="mb-4 flex items-center justify-between">
                  <p class="font-bold">{{ getCategory(activeCat)?.title }}</p>
                  <RouterLink :to="{ path: '/shop', query: { category: activeCat } }" class="flex items-center gap-1 text-xs font-semibold text-brand-600">
                    همه کالاها <ChevronLeft class="size-3.5" />
                  </RouterLink>
                </div>
                <div class="mb-5 flex flex-wrap gap-2">
                  <RouterLink v-for="b in brands.slice(0, 6)" :key="b.slug" :to="{ path: '/shop', query: { category: activeCat, brand: b.slug } }" class="chip">{{ b.title }}</RouterLink>
                </div>
                <div v-if="activeProducts.length" class="grid grid-cols-2 gap-3">
                  <RouterLink v-for="p in activeProducts" :key="p.id" :to="`/product/${p.slug}`" class="flex items-center gap-3 rounded-2xl p-2 hover:bg-page">
                    <img :src="p.image" :alt="p.title" class="size-14 rounded-xl object-cover" loading="lazy">
                    <div class="min-w-0">
                      <p class="line-clamp-2 text-xs leading-5">{{ p.title }}</p>
                      <p class="mt-1 text-xs font-bold">{{ toman(p.price) }}</p>
                    </div>
                  </RouterLink>
                </div>
                <p v-else class="text-sm text-muted">به‌زودی کالاهای این دسته اضافه می‌شوند.</p>
              </div>
            </div>
          </div>
        </Transition>
      </div>

      <!-- Search -->
      <div class="relative hidden flex-1 md:block lg:max-w-xl">
        <form class="relative" role="search" @submit.prevent="submitSearch()">
          <Search class="pointer-events-none absolute right-4 top-1/2 size-[18px] -translate-y-1/2 text-muted" />
          <input
            v-model="q"
            type="search"
            class="input h-12 pr-11"
            placeholder="دنبال چی می‌گردی؟"
            aria-label="جستجو"
            @focus="searchFocused = true"
            @blur="onBlur"
          >
        </form>
        <Transition name="fade">
          <div v-if="searchFocused" class="card absolute inset-x-0 top-full mt-2 p-3 shadow-2xl shadow-black/10">
            <template v-if="suggestions.length">
              <RouterLink v-for="p in suggestions" :key="p.id" :to="`/product/${p.slug}`" class="flex items-center gap-3 rounded-xl p-2 hover:bg-page">
                <img :src="p.image" alt="" class="size-10 rounded-lg object-cover">
                <span class="line-clamp-1 flex-1 text-sm">{{ p.title }}</span>
                <span class="text-xs font-bold">{{ fa(p.price) }}</span>
              </RouterLink>
              <button class="mt-1 w-full rounded-xl p-2 text-sm font-semibold text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-500/10" @mousedown.prevent="submitSearch()">
                مشاهده همه نتایج «{{ q }}»
              </button>
            </template>
            <template v-else>
              <p class="mb-2 flex items-center gap-1 px-1 text-xs font-semibold text-muted"><Flame class="size-4 text-brand-500" /> جستجوهای پرطرفدار</p>
              <div class="flex flex-wrap gap-2">
                <button v-for="t in trending" :key="t" class="chip" @mousedown.prevent="submitSearch(t)">{{ t }}</button>
              </div>
            </template>
          </div>
        </Transition>
      </div>

      <div class="ms-auto flex items-center gap-1.5">
        <button class="btn btn-ghost btn-icon" :aria-label="dark ? 'حالت روشن' : 'حالت تاریک'" @click="toggle">
          <Sun v-if="dark" class="size-5" /><Moon v-else class="size-5" />
        </button>
        <RouterLink to="/account/wishlist" class="btn btn-ghost btn-icon hidden sm:inline-flex" aria-label="علاقه‌مندی‌ها"><Heart class="size-5" /></RouterLink>
        <button class="btn btn-ghost btn-icon relative" aria-label="سبد خرید" @click="cartOpen = true">
          <ShoppingCart class="size-5" />
          <span v-if="cart.count.value" class="absolute -left-1 -top-1 grid min-w-5 place-items-center rounded-full border-2 border-card bg-brand-500 px-1 text-[10px] font-bold text-white">{{ fa(cart.count.value) }}</span>
        </button>
        <RouterLink v-if="auth.loggedIn.value" to="/account" class="btn btn-ghost hidden h-11 sm:inline-flex">
          <UserRound class="size-5" /> {{ auth.user.value?.name }}
        </RouterLink>
        <RouterLink v-else to="/auth" class="btn btn-ghost hidden h-11 sm:inline-flex"><UserRound class="size-5" /> ورود | ثبت‌نام</RouterLink>
      </div>
    </div>

    <!-- secondary nav -->
    <nav class="container-x hidden h-11 items-center gap-6 text-[13px] text-muted lg:flex">
      <RouterLink :to="{ path: '/shop', query: { discounted: '1' } }" class="flex items-center gap-1.5 font-semibold text-brand-600"><BadgePercent class="size-4" /> شگفت‌انگیزها</RouterLink>
      <RouterLink :to="{ path: '/shop', query: { sort: 'bestseller' } }" class="hover:text-ink">پرفروش‌ترین‌ها</RouterLink>
      <RouterLink :to="{ path: '/shop', query: { sort: 'newest' } }" class="hover:text-ink">جدیدترین‌ها</RouterLink>
      <RouterLink to="/categories" class="hover:text-ink">همه دسته‌ها</RouterLink>
      <RouterLink to="/blog" class="flex items-center gap-1.5 hover:text-ink"><Newspaper class="size-4" /> مجله</RouterLink>
      <RouterLink to="/compare" class="flex items-center gap-1.5 hover:text-ink"><GitCompareArrows class="size-4" /> مقایسه</RouterLink>
      <span class="ms-auto flex items-center gap-5">
        <RouterLink to="/faq" class="hover:text-ink">سوالات متداول</RouterLink>
        <RouterLink to="/contact" class="hover:text-ink">تماس با ما</RouterLink>
      </span>
    </nav>

    <!-- mobile search -->
    <div class="container-x pb-3 md:hidden">
      <form class="relative" role="search" @submit.prevent="submitSearch()">
        <Search class="pointer-events-none absolute right-4 top-1/2 size-[18px] -translate-y-1/2 text-muted" />
        <input v-model="q" type="search" class="input h-11 pr-11" placeholder="جستجو در تکانو" aria-label="جستجو">
      </form>
    </div>
  </header>

  <!-- Mobile drawer -->
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="menuOpen" class="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm lg:hidden" @click="menuOpen = false" />
    </Transition>
    <Transition name="drawer-r">
      <aside v-if="menuOpen" class="fixed inset-y-0 right-0 z-50 flex w-[86%] max-w-sm flex-col bg-card lg:hidden">
        <div class="flex items-center justify-between border-b border-line p-4">
          <Logo />
          <button class="btn btn-ghost btn-icon" aria-label="بستن" @click="menuOpen = false"><X class="size-5" /></button>
        </div>
        <div class="flex-1 overflow-y-auto p-3">
          <p class="px-3 pb-2 pt-1 text-xs font-semibold text-muted">دسته‌بندی‌ها</p>
          <RouterLink v-for="c in categories" :key="c.slug" :to="{ path: '/shop', query: { category: c.slug } }" class="flex items-center gap-3 rounded-xl px-3 py-3 text-sm hover:bg-page">
            <DynIcon :name="c.icon" class="size-5 text-muted" /> {{ c.title }}
            <ChevronLeft class="ms-auto size-4 opacity-40" />
          </RouterLink>
          <hr class="my-3 border-line">
          <RouterLink v-for="l in [['/blog','مجله تکانو'],['/compare','مقایسه کالا'],['/faq','سوالات متداول'],['/about','درباره ما'],['/contact','تماس با ما']]" :key="l[0]" :to="l[0]" class="block rounded-xl px-3 py-3 text-sm hover:bg-page">{{ l[1] }}</RouterLink>
        </div>
        <div class="border-t border-line p-4">
          <RouterLink to="/auth" class="btn btn-primary w-full">ورود یا ثبت‌نام</RouterLink>
        </div>
      </aside>
    </Transition>
  </Teleport>
</template>

<style scoped>
.drawer-r-enter-active, .drawer-r-leave-active { transition: transform .28s cubic-bezier(.2,.8,.2,1); }
.drawer-r-enter-from, .drawer-r-leave-to { transform: translateX(100%); }
</style>
