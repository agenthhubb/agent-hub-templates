<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Search, ShoppingCart, Sun, Moon, UserRound, Menu, X, GitCompareArrows, Heart, Command } from 'lucide-vue-next'
import { DynIcon, byCategory, categories, fa, products, useAuth, useCart, useCompare, useTheme } from '@templates/storefront'
import VLogo from '@/components/VLogo.vue'
import { useUi } from '@/composables/useUi'

const { dark, toggle } = useTheme()
const cart = useCart()
const compare = useCompare()
const auth = useAuth()
const { cartOpen, menuOpen, cmdOpen } = useUi()
const route = useRoute()
watch(() => route.fullPath, () => (menuOpen.value = false))
const activeCat = computed(() => route.query.category as string | undefined)
function onKey(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    cmdOpen.value = !cmdOpen.value
  }
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-edge bg-bg/85 backdrop-blur-xl">
    <div class="mono hidden border-b border-edge text-[11px] text-dim md:block">
      <div class="shell flex h-8 items-center gap-6">
        <span class="flex items-center gap-1.5"><span class="size-1.5 animate-pulse rounded-full bg-ok" />SYSTEM ONLINE</span>
        <span>ارسال رایگان &gt; ۵M تومان</span><span>گارانتی ۱۸ ماهه</span>
        <span class="ms-auto">کد YALDA = ۱۰٪ OFF</span>
      </div>
    </div>
    <div class="shell flex h-16 items-center gap-3">
      <button class="v-ico lg:hidden" aria-label="منو" @click="menuOpen = true"><Menu class="size-5" /></button>
      <VLogo />
      <button class="mx-auto hidden h-11 w-full max-w-lg items-center gap-3 rounded-[.625rem] border border-edge bg-panel px-3 text-sm text-dim transition hover:border-volt md:flex" @click="cmdOpen = true">
        <Search class="size-4" /><span>جستجو بین {{ fa(products.length) }} کالا، برند، دسته…</span>
        <kbd class="mono ms-auto flex items-center gap-0.5 rounded border border-edge px-1.5 py-0.5 text-[10px]" dir="ltr"><Command class="size-3" />K</kbd>
      </button>
      <div class="ms-auto flex items-center gap-1.5 md:ms-0">
        <button class="v-ico md:hidden" aria-label="جستجو" @click="cmdOpen = true"><Search class="size-[18px]" /></button>
        <button class="v-ico" :aria-label="dark ? 'حالت روشن' : 'حالت تاریک'" @click="toggle"><Sun v-if="dark" class="size-[18px]" /><Moon v-else class="size-[18px]" /></button>
        <RouterLink to="/compare" class="v-ico relative hidden sm:grid" aria-label="مقایسه"><GitCompareArrows class="size-[18px]" /><span v-if="compare.ids.value.length" class="mono absolute -left-1 -top-1 grid size-4 place-items-center rounded bg-cyan text-[9px] font-black text-ink">{{ compare.ids.value.length }}</span></RouterLink>
        <RouterLink to="/account/wishlist" class="v-ico hidden sm:grid" aria-label="علاقه‌مندی"><Heart class="size-[18px]" /></RouterLink>
        <RouterLink :to="auth.loggedIn.value ? '/account' : '/auth'" class="v-ico hidden sm:grid" aria-label="حساب"><UserRound class="size-[18px]" /></RouterLink>
        <button class="v-btn v-btn-volt h-10 px-3" aria-label="سبد خرید" @click="cartOpen = true"><ShoppingCart class="size-[18px]" /><span class="mono">{{ cart.count.value }}</span></button>
      </div>
    </div>
    <nav class="hidden border-t border-edge lg:block" aria-label="دسته‌ها">
      <div class="shell no-scrollbar flex h-12 items-center gap-1 overflow-x-auto text-[13px] font-semibold">
        <RouterLink v-for="c in categories" :key="c.slug" :to="`/shop?category=${c.slug}`" class="flex h-9 shrink-0 items-center gap-2 rounded-lg px-3 transition hover:bg-panel hover:text-volt" :class="activeCat === c.slug && 'bg-panel text-volt'"><DynIcon :name="c.icon" class="size-4" />{{ c.title }}</RouterLink>
        <span class="mx-2 h-5 w-px bg-edge" />
        <RouterLink to="/shop?discounted=1" class="flex h-9 shrink-0 items-center rounded-lg px-3 text-hot">⚡ تخفیف‌ها</RouterLink>
        <RouterLink to="/blog" class="flex h-9 shrink-0 items-center rounded-lg px-3 hover:text-volt">بررسی‌ها</RouterLink>
      </div>
    </nav>
  </header>

  <Teleport to="body">
    <Transition name="fade"><div v-if="menuOpen" class="fixed inset-0 z-50 bg-black/60" @click="menuOpen = false" /></Transition>
    <Transition name="slide-r">
      <aside v-if="menuOpen" class="fixed inset-y-0 right-0 z-50 w-[86%] max-w-sm overflow-y-auto border-l border-edge bg-panel p-4">
        <div class="mb-5 flex items-center justify-between"><VLogo /><button class="v-ico" aria-label="بستن" @click="menuOpen = false"><X class="size-5" /></button></div>
        <p class="kicker mb-2">// دسته‌ها</p>
        <RouterLink v-for="c in categories" :key="c.slug" :to="`/shop?category=${c.slug}`" class="flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm font-semibold hover:bg-panel-2"><DynIcon :name="c.icon" class="size-4 text-volt" />{{ c.title }}<span class="mono ms-auto text-[11px] text-dim">{{ byCategory(c.slug).length }}</span></RouterLink>
        <p class="kicker mb-2 mt-6">// صفحات</p>
        <RouterLink v-for="l in [['/compare', 'مقایسه'], ['/blog', 'بررسی‌ها'], ['/faq', 'سوالات'], ['/contact', 'تماس'], ['/about', 'درباره ولت'], ['/auth', 'ورود / ثبت‌نام']]" :key="l[0]" :to="l[0]" class="block rounded-lg px-2 py-2.5 text-sm font-semibold hover:bg-panel-2">{{ l[1] }}</RouterLink>
      </aside>
    </Transition>
  </Teleport>
</template>
