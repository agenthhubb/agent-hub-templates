<script setup lang="ts">
import MixedText from '@/components/ui/MixedText.vue'
import { formatPrice, SmartLink, toFaDigits, useCatalog } from '@templates/core'
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { IconName } from '@/components/ui/icons'
import SiteLogo from '@/components/ui/SiteLogo.vue'
import { searchProducts } from '@/composables/productSearch'
import { useCart, useShop } from '@/composables/useShop'
import type { SiteHeaderProps } from '.'

const props = defineProps<SiteHeaderProps>()

const route = useRoute()
const router = useRouter()
const catalog = useCatalog()
const { cartCount, compareIds, wishlistIds } = useShop()
const { total: cartTotal } = useCart()
const uid = useId()

type Menu = 'categories' | 'account' | null
const menu = ref<Menu>(null)
const drawer = ref(false)
const drawerCats = ref(false)
const root = ref<HTMLElement | null>(null)

const toggle = (m: Exclude<Menu, null>) => (menu.value = menu.value === m ? null : m)
const isActive = (href: string) => {
  const path = href.split(/[?#]/)[0]!
  return path === '/' ? route.path === '/' : route.path === path || route.path.startsWith(`${path}/`)
}
const countIn = (id: string) => catalog.value.products.filter((p) => p.categoryId === id).length
const icon = (name: string) => name as IconName
const badge = (n: number) => (n > 99 ? '۹۹+' : toFaDigits(n))
const tel = (v: string) => `tel:${v.replace(/[^\d۰-۹+]/g, '')}`

/* ── search with suggestions ───────────────────────────────────── */
const query = ref(typeof route.query.q === 'string' ? route.query.q : '')
const focused = ref(false)
const active = ref(-1)
const suggestions = computed(() => (query.value.trim().length < 2 ? [] : searchProducts(catalog.value, query.value).slice(0, 5)))
const showSuggest = computed(() => focused.value && query.value.trim().length >= 2)
watch(query, () => (active.value = -1))

function submitSearch() {
  const pick = suggestions.value[active.value]
  focused.value = false
  if (pick) return router.push(`/product/${pick.slug}`)
  const q = query.value.trim()
  router.push({ path: '/shop', query: q ? { q } : {} })
}
function onSearchKey(e: KeyboardEvent) {
  const n = suggestions.value.length
  if (e.key === 'ArrowDown' && n) {
    e.preventDefault()
    active.value = (active.value + 1) % n
  } else if (e.key === 'ArrowUp' && n) {
    e.preventDefault()
    active.value = (active.value - 1 + n) % n
  } else if (e.key === 'Escape') {
    focused.value = false
  }
}
function onSearchBlur() {
  // let a click on a suggestion land first
  setTimeout(() => (focused.value = false), 120)
}

/* ── global close behaviour ─────────────────────────────────────── */
function onDocClick(e: MouseEvent) {
  if (menu.value && root.value && !root.value.contains(e.target as Node)) menu.value = null
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    menu.value = null
    drawer.value = false
  }
}
onMounted(() => {
  document.addEventListener('click', onDocClick)
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  document.removeEventListener('click', onDocClick)
  window.removeEventListener('keydown', onKey)
  document.documentElement.style.overflow = ''
})
watch(drawer, (open) => (document.documentElement.style.overflow = open ? 'hidden' : ''))
watch(
  () => route.fullPath,
  () => {
    menu.value = null
    drawer.value = false
    focused.value = false
    query.value = typeof route.query.q === 'string' ? route.query.q : ''
  },
)

const accountItems = computed(() => [
  { label: 'ورود / ثبت‌نام', href: props.accountHref, icon: 'user', count: 0 },
  { label: 'علاقه‌مندی‌ها', href: props.wishlistHref, icon: 'heart-outline', count: wishlistIds.value.length },
  { label: 'مقایسهٔ کالاها', href: props.compareHref, icon: 'compare', count: compareIds.value.length },
  { label: 'سبد خرید', href: props.cartHref, icon: 'basket', count: cartCount.value },
])
</script>

<template>
  <header ref="root" class="relative z-40 bg-canvas">
    <!-- ── top row: logo, search, account, cart ────────────────── -->
    <div class="page-container flex h-[72px] items-center gap-3 sm:h-20 lg:h-[106px] lg:gap-8 xl:gap-10">
      <button type="button" class="grid size-11 shrink-0 place-items-center rounded-full bg-mist-strong text-ink lg:hidden" :aria-expanded="drawer" aria-label="منو" @click="drawer = true">
        <AppIcon name="menu" :size="22" />
      </button>
      <SmartLink to="/" class="shrink-0 max-lg:mx-auto" :aria-label="brand"><SiteLogo :src="logo" :name="brand" /></SmartLink>

      <!-- search (desktop) -->
      <form role="search" class="relative hidden w-[min(407px,38vw)] lg:block" @submit.prevent="submitSearch">
        <div class="flex h-[49px] items-center gap-2 rounded-full border border-line-strong bg-surface ps-5 pe-3 transition focus-within:border-primary">
          <input
            v-model="query"
            type="search"
            class="h-full min-w-0 flex-1 bg-transparent text-[13.5px] outline-none placeholder:text-ink-muted"
            :placeholder="searchPlaceholder"
            role="combobox"
            aria-autocomplete="list"
            :aria-expanded="showSuggest"
            :aria-controls="`${uid}-suggest`"
            :aria-activedescendant="active >= 0 ? `${uid}-s${active}` : undefined"
            aria-label="جستجوی محصولات"
            @focus="focused = true"
            @blur="onSearchBlur"
            @keydown="onSearchKey"
          />
          <button type="submit" class="grid size-9 place-items-center rounded-full text-ink transition hover:text-heading" aria-label="جستجو"><AppIcon name="search" :size="24" /></button>
        </div>
        <Transition enter-active-class="transition duration-150" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
          <div v-if="showSuggest" :id="`${uid}-suggest`" role="listbox" class="absolute top-full right-0 z-10 mt-2 w-full min-w-[380px] overflow-hidden rounded-card bg-surface p-2 shadow-float ring-1 ring-line">
            <RouterLink
              v-for="(p, i) in suggestions"
              :id="`${uid}-s${i}`"
              :key="p.id"
              :to="`/product/${p.slug}`"
              role="option"
              :aria-selected="i === active"
              class="flex items-center gap-3 rounded-control p-2 transition"
              :class="i === active ? 'bg-mist' : 'hover:bg-mist'"
            >
              <img :src="p.images[0]" alt="" class="size-12 shrink-0 rounded-control bg-mist object-contain p-1" />
              <span class="line-clamp-1 min-w-0 flex-1 text-[13px] font-medium"><MixedText :text="p.title" /></span>
              <span class="shrink-0 text-[12px] font-bold text-heading">{{ formatPrice(p.price) }} <span class="font-normal text-ink-muted">تومان</span></span>
            </RouterLink>
            <p v-if="!suggestions.length" class="px-3 py-4 text-center text-[13px] text-ink-muted">محصولی با این نام پیدا نشد</p>
            <button type="submit" class="mt-1 flex w-full items-center justify-center gap-2 rounded-control py-2.5 text-[13px] font-bold text-accent hover:bg-accent-pale">
              همهٔ نتایج برای «{{ query.trim() }}» <AppIcon name="arrow-left" :size="16" />
            </button>
          </div>
        </Transition>
      </form>

      <!-- account + cart -->
      <div class="flex shrink-0 items-center gap-2.5 sm:gap-4 lg:ms-auto">
        <div class="relative">
          <button
            type="button"
            class="relative grid size-11 place-items-center rounded-full bg-mist-strong text-ink transition hover:bg-line-strong lg:size-[50px]"
            :aria-expanded="menu === 'account'"
            aria-haspopup="true"
            aria-label="حساب کاربری"
            @click.stop="toggle('account')"
          >
            <AppIcon name="user" :size="23" />
          </button>
          <Transition enter-active-class="transition duration-150" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
            <div v-if="menu === 'account'" class="absolute top-full left-0 z-10 mt-3 w-60 rounded-card bg-surface p-2 shadow-float ring-1 ring-line">
              <SmartLink v-for="item in accountItems" :key="item.href" :to="item.href" class="flex h-11 items-center gap-3 rounded-control px-3 text-[13.5px] transition hover:bg-mist">
                <AppIcon :name="icon(item.icon)" :size="20" class="text-heading" />
                {{ item.label }}
                <span v-if="item.count" class="ms-auto grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1.5 text-[11px] font-bold text-on-accent">{{ badge(item.count) }}</span>
              </SmartLink>
            </div>
          </Transition>
        </div>
        <SmartLink :to="cartHref" class="group flex items-center gap-3" :aria-label="`${cartLabel} (${cartCount} کالا)`">
          <span class="relative grid size-11 place-items-center rounded-full bg-accent text-on-accent shadow-hot transition group-hover:bg-accent-deep lg:size-[50px]">
            <AppIcon name="basket" :size="24" />
            <span v-if="cartCount" class="absolute -top-1.5 -right-1.5 grid h-[22px] min-w-[22px] place-items-center rounded-full bg-surface px-1 text-[12px] font-bold text-accent shadow-soft ring-1 ring-line">{{ badge(cartCount) }}</span>
          </span>
          <span class="hidden leading-tight lg:block">
            <span class="block text-[13px] text-ink">{{ cartLabel }}</span>
            <span class="mt-0.5 block text-[12px] text-ink-muted"
              ><b class="text-[15px] font-black text-ink">{{ formatPrice(cartTotal) }}</b> تومان</span
            >
          </span>
        </SmartLink>
      </div>
    </div>

    <!-- search (mobile) -->
    <form role="search" class="page-container pb-4 lg:hidden" @submit.prevent="submitSearch">
      <label class="flex h-12 items-center gap-3 rounded-full border border-line-strong bg-surface px-4 sm:h-[52px]">
        <AppIcon name="search" :size="22" class="shrink-0" />
        <input v-model="query" type="search" class="h-full min-w-0 flex-1 bg-transparent text-[14px] outline-none placeholder:text-ink-muted" :placeholder="searchPlaceholder" aria-label="جستجوی محصولات" />
      </label>
    </form>

    <!-- ── green nav bar ───────────────────────────────────────── -->
    <div class="page-container hidden lg:block">
      <div class="relative flex h-[68px] items-center gap-7 rounded-full bg-primary ps-2.5 pe-8 text-on-primary shadow-glow xl:gap-12">
        <div class="relative">
          <button
            type="button"
            class="flex h-[46px] items-center gap-3 rounded-full bg-surface ps-4 pe-5 text-[14px] font-bold text-ink transition hover:bg-mist xl:text-[15px]"
            :aria-expanded="menu === 'categories'"
            aria-haspopup="true"
            @click.stop="toggle('categories')"
          >
            <AppIcon name="menu" :size="24" class="-scale-x-100" />
            {{ categoriesLabel }}
          </button>
          <Transition enter-active-class="transition duration-150" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
            <div v-if="menu === 'categories'" class="absolute top-full right-0 z-10 mt-5 w-[min(680px,80vw)] rounded-card bg-surface p-4 text-ink shadow-float ring-1 ring-line">
              <ul class="grid grid-cols-3 gap-1">
                <li v-for="c in catalog.categories" :key="c.id">
                  <RouterLink :to="`/shop/${c.slug}`" class="group flex items-center gap-3 rounded-control p-2.5 transition hover:bg-mist">
                    <span class="grid size-12 shrink-0 place-items-center rounded-control border border-line text-ink transition group-hover:border-primary group-hover:bg-primary group-hover:text-on-primary">
                      <AppIcon :name="icon(c.icon ?? 'grid')" :size="30" />
                    </span>
                    <span>
                      <span class="block text-[14px] font-bold">{{ c.title }}</span>
                      <span class="text-[12px] text-ink-muted">{{ toFaDigits(countIn(c.id)) }} کالا</span>
                    </span>
                  </RouterLink>
                </li>
              </ul>
              <RouterLink to="/shop" class="mt-3 flex items-center justify-center gap-2 rounded-control bg-mist py-3 text-[13px] font-bold transition hover:bg-mist-strong">
                مشاهدهٔ همهٔ محصولات <AppIcon name="arrow-left" :size="16" class="text-accent" />
              </RouterLink>
            </div>
          </Transition>
        </div>

        <nav aria-label="منوی اصلی">
          <ul class="flex items-center gap-6 text-[14px] whitespace-nowrap xl:gap-[46px] xl:text-[15px]">
            <li v-for="link in links" :key="link.label">
              <SmartLink
                :to="link.href"
                class="relative py-2 transition after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-accent after:transition-transform hover:after:scale-x-100"
                :class="isActive(link.href) ? 'font-bold after:scale-x-100' : 'text-white/90 hover:text-white'"
                :aria-current="isActive(link.href) ? 'page' : undefined"
                >{{ link.label }}</SmartLink
              >
            </li>
          </ul>
        </nav>

        <ul class="ms-auto flex items-center gap-5 xl:gap-6">
          <li v-for="(c, i) in contacts" :key="c.label" class="flex items-center gap-5 xl:gap-6" :class="i > 0 && 'max-xl:hidden'">
            <span v-if="i > 0" class="h-7 w-px bg-white/30" aria-hidden="true" />
            <a :href="tel(c.value)" class="group flex items-center gap-2.5">
              <span class="leading-tight">
                <span class="block text-[12px] text-white/80">{{ c.label }}</span>
                <span class="block text-[14px] font-medium tracking-wide group-hover:text-accent-soft">{{ c.value }}</span>
              </span>
              <AppIcon :name="icon(c.icon)" :size="22" class="text-accent" />
            </a>
          </li>
        </ul>
      </div>
    </div>

    <!-- mobile drawer -->
    <Transition enter-active-class="transition-opacity duration-200" enter-from-class="opacity-0" leave-active-class="transition-opacity duration-200" leave-to-class="opacity-0">
      <div v-if="drawer" class="fixed inset-0 z-50 bg-black/40 lg:hidden" @click.self="drawer = false">
        <aside class="drawer-panel absolute inset-y-0 start-0 flex w-[min(340px,88vw)] flex-col overflow-y-auto bg-canvas p-5 shadow-float" aria-label="منو">
          <div class="flex items-center justify-between">
            <SiteLogo :src="logo" :name="brand" size="sm" />
            <button type="button" class="grid size-10 place-items-center rounded-full bg-mist-strong" aria-label="بستن منو" @click="drawer = false"><AppIcon name="close" :size="20" /></button>
          </div>
          <button type="button" class="mt-6 flex h-12 items-center gap-3 rounded-full bg-primary px-5 text-[14px] font-bold text-on-primary shadow-glow" :aria-expanded="drawerCats" @click="drawerCats = !drawerCats">
            <AppIcon name="menu" :size="20" class="-scale-x-100" /> {{ categoriesLabel }}
            <AppIcon name="chevron-down" :size="14" class="ms-auto transition-transform" :class="drawerCats && 'rotate-180'" />
          </button>
          <ul v-if="drawerCats" class="mt-2 space-y-1">
            <li v-for="c in catalog.categories" :key="c.id">
              <RouterLink :to="`/shop/${c.slug}`" class="flex h-11 items-center gap-3 rounded-control px-3 text-[14px] hover:bg-mist">
                <AppIcon :name="icon(c.icon ?? 'grid')" :size="24" /> {{ c.title }}
              </RouterLink>
            </li>
          </ul>
          <ul class="mt-3 space-y-1">
            <li><SmartLink to="/" class="flex h-12 items-center rounded-control px-4 text-[14px]" :class="isActive('/') ? 'bg-accent-pale font-bold text-accent-deep' : 'hover:bg-mist'">صفحه اصلی</SmartLink></li>
            <li v-for="link in links" :key="link.label">
              <SmartLink :to="link.href" class="flex h-12 items-center rounded-control px-4 text-[14px]" :class="isActive(link.href) ? 'bg-accent-pale font-bold text-accent-deep' : 'hover:bg-mist'">{{ link.label }}</SmartLink>
            </li>
            <li><SmartLink :to="wishlistHref" class="flex h-12 items-center gap-2.5 rounded-control px-4 text-[14px] hover:bg-mist"><AppIcon name="heart-outline" :size="20" class="text-accent" /> علاقه‌مندی‌ها</SmartLink></li>
            <li><SmartLink :to="compareHref" class="flex h-12 items-center gap-2.5 rounded-control px-4 text-[14px] hover:bg-mist"><AppIcon name="compare" :size="20" class="text-accent" /> مقایسهٔ کالاها</SmartLink></li>
          </ul>
          <div class="mt-auto space-y-2 pt-6">
            <a v-for="c in contacts" :key="c.label" :href="tel(c.value)" class="flex h-12 items-center justify-between rounded-control bg-mist px-4 text-[14px]">
              <span class="text-ink-muted">{{ c.label }}</span>
              <span class="flex items-center gap-2 font-bold">{{ c.value }} <AppIcon :name="icon(c.icon)" :size="20" class="text-accent" /></span>
            </a>
          </div>
        </aside>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.drawer-panel {
  animation: drawer-in 0.26s cubic-bezier(0.2, 0.8, 0.2, 1);
}
@keyframes drawer-in {
  from {
    transform: translateX(100%);
  }
}
@media (prefers-reduced-motion: reduce) {
  .drawer-panel {
    animation: none;
  }
}
</style>
