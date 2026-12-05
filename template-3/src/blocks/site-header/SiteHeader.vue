<script setup lang="ts">
import { formatPrice, SmartLink, toFaDigits, useCatalog } from '@templates/core'
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { IconName } from '@/components/ui/icons'
import SiteLogo from '@/components/ui/SiteLogo.vue'
import { searchProducts } from '@/composables/productSearch'
import { useShop } from '@/composables/useShop'
import type { SiteHeaderProps } from '.'

const props = defineProps<SiteHeaderProps>()

const route = useRoute()
const router = useRouter()
const catalog = useCatalog()
const { cartCount, compareIds, wishlistIds } = useShop()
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
  <header ref="root" class="relative z-40 bg-surface shadow-header">
    <!-- ── top row ─────────────────────────────────────────────── -->
    <div class="page-container flex h-[72px] items-center gap-3 sm:h-20 lg:h-[100px] lg:gap-10 xl:gap-12">
      <button type="button" class="grid size-11 shrink-0 place-items-center rounded-full bg-mist-strong text-ink lg:hidden" :aria-expanded="drawer" aria-label="منو" @click="drawer = true">
        <AppIcon name="menu" :size="22" />
      </button>
      <SmartLink v-if="showLogo" to="/" class="shrink-0 max-lg:mx-auto" :aria-label="brand"><SiteLogo :src="logo" :name="brand" /></SmartLink>

      <nav class="hidden lg:block" aria-label="منوی اصلی">
        <ul class="flex items-center gap-7 text-[14px] whitespace-nowrap xl:gap-[52px] xl:text-[15px]">
          <li v-for="link in links" :key="link.label">
            <SmartLink :to="link.href" class="transition hover:text-primary" :class="isActive(link.href) ? 'font-medium text-primary' : 'text-ink'" :aria-current="isActive(link.href) ? 'page' : undefined">{{ link.label }}</SmartLink>
          </li>
        </ul>
      </nav>

      <!-- search (desktop) -->
      <form role="search" class="relative ms-auto hidden w-[260px] lg:block xl:w-[322px]" @submit.prevent="submitSearch">
        <div class="flex h-[50px] items-center gap-2 rounded-full border-[1.5px] border-line-strong bg-surface ps-5 pe-3 transition focus-within:border-primary">
          <input
            v-model="query"
            type="search"
            class="h-full min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:text-ink-muted"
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
          <button type="submit" class="grid size-9 place-items-center rounded-full text-ink hover:text-primary" aria-label="جستجو"><AppIcon name="search" :size="22" /></button>
        </div>
        <Transition enter-active-class="transition duration-150" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
          <div v-if="showSuggest" :id="`${uid}-suggest`" role="listbox" class="absolute top-full left-0 mt-2 w-[400px] overflow-hidden rounded-card bg-surface p-2 shadow-float ring-1 ring-line">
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
              <span class="line-clamp-1 min-w-0 flex-1 text-[13px] font-medium">{{ p.title }}</span>
              <span class="shrink-0 text-[12px] font-bold text-primary">{{ formatPrice(p.price) }} <span class="font-normal text-ink-muted">تومان</span></span>
            </RouterLink>
            <p v-if="!suggestions.length" class="px-3 py-4 text-center text-[13px] text-ink-muted">محصولی با این نام پیدا نشد</p>
            <button type="submit" class="mt-1 flex w-full items-center justify-center gap-2 rounded-control py-2.5 text-[13px] font-bold text-primary hover:bg-primary-pale/50">
              همهٔ نتایج برای «{{ query.trim() }}» <AppIcon name="arrow-left" :size="16" />
            </button>
          </div>
        </Transition>
      </form>

      <!-- account + cart -->
      <div class="flex shrink-0 items-center gap-2.5 sm:gap-4" :class="!showLogo && 'max-lg:ms-auto'">
        <div class="relative">
          <button
            type="button"
            class="relative grid size-11 place-items-center rounded-full bg-mist-strong text-ink transition hover:bg-line-strong lg:size-[50px]"
            :aria-expanded="menu === 'account'"
            aria-haspopup="true"
            aria-label="حساب کاربری"
            @click.stop="toggle('account')"
          >
            <AppIcon name="user" :size="24" />
          </button>
          <Transition enter-active-class="transition duration-150" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
            <div v-if="menu === 'account'" class="absolute top-full left-0 mt-3 w-60 rounded-card bg-surface p-2 shadow-float ring-1 ring-line">
              <SmartLink v-for="item in accountItems" :key="item.href" :to="item.href" class="flex h-11 items-center gap-3 rounded-control px-3 text-[13.5px] transition hover:bg-mist">
                <AppIcon :name="icon(item.icon)" :size="20" class="text-primary" />
                {{ item.label }}
                <span v-if="item.count" class="ms-auto grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1.5 text-[11px] font-bold text-on-primary">{{ badge(item.count) }}</span>
              </SmartLink>
            </div>
          </Transition>
        </div>
        <SmartLink :to="cartHref" class="relative grid size-11 place-items-center rounded-full bg-primary text-on-primary shadow-red transition hover:bg-primary-deep lg:size-[50px]" :aria-label="`سبد خرید (${cartCount} کالا)`">
          <AppIcon name="basket" :size="24" />
          <span v-if="cartCount" class="absolute -top-1.5 -right-1.5 grid h-[22px] min-w-[22px] place-items-center rounded-full bg-surface px-1 text-[12px] font-bold text-primary shadow-soft ring-1 ring-line">{{ badge(cartCount) }}</span>
        </SmartLink>
      </div>
    </div>

    <!-- search (mobile) -->
    <form role="search" class="page-container pb-4 lg:hidden" @submit.prevent="submitSearch">
      <label class="flex h-12 items-center gap-3 rounded-full border-[1.5px] border-line-strong px-4 sm:h-[52px]">
        <AppIcon name="search" :size="22" class="shrink-0" />
        <input v-model="query" type="search" class="h-full min-w-0 flex-1 bg-transparent text-[14px] outline-none placeholder:text-ink-muted" :placeholder="searchPlaceholder" aria-label="جستجوی محصولات" />
      </label>
    </form>

    <!-- ── second row ──────────────────────────────────────────── -->
    <div class="hidden border-t border-line lg:block">
      <div class="page-container flex h-20 items-center gap-6 xl:gap-12">
        <div class="relative">
          <button
            type="button"
            class="flex h-10 items-center gap-2.5 rounded-full bg-primary ps-4 pe-5 text-[13px] font-bold text-on-primary shadow-red transition hover:bg-primary-deep"
            :aria-expanded="menu === 'categories'"
            aria-haspopup="true"
            @click.stop="toggle('categories')"
          >
            <AppIcon name="menu" :size="20" class="-scale-x-100" />
            {{ categoriesLabel }}
          </button>
          <Transition enter-active-class="transition duration-150" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
            <div v-if="menu === 'categories'" class="absolute top-full right-0 mt-4 w-[620px] rounded-card bg-surface p-4 shadow-float ring-1 ring-line">
              <ul class="grid grid-cols-2 gap-1">
                <li v-for="c in catalog.categories" :key="c.id">
                  <RouterLink :to="`/shop/${c.slug}`" class="group flex items-center gap-3 rounded-control p-2.5 transition hover:bg-mist">
                    <span class="grid size-12 shrink-0 place-items-center rounded-control bg-mist text-ink transition group-hover:bg-primary group-hover:text-on-primary">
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
                مشاهدهٔ همهٔ محصولات <AppIcon name="arrow-left" :size="16" />
              </RouterLink>
            </div>
          </Transition>
        </div>

        <ul class="flex items-center gap-6 text-[13px] whitespace-nowrap text-ink/70 xl:gap-12">
          <li v-for="q in quickLinks" :key="q.label">
            <SmartLink :to="q.href" class="flex items-center gap-2 transition hover:text-primary">
              <AppIcon :name="icon(q.icon)" :size="22" />
              {{ q.label }}
            </SmartLink>
          </li>
        </ul>

        <ul class="ms-auto flex items-center gap-5 xl:gap-6">
          <li v-for="(c, i) in contacts" :key="c.label" class="flex items-center gap-5 xl:gap-6">
            <span v-if="i > 0" class="h-7 w-px bg-line-strong" aria-hidden="true" />
            <a :href="tel(c.value)" class="group flex items-center gap-2.5">
              <span class="leading-tight">
                <span class="block text-[11.5px] text-ink-muted">{{ c.label }}</span>
                <span class="block text-[14px] font-medium tracking-wide group-hover:text-primary">{{ c.value }}</span>
              </span>
              <AppIcon :name="icon(c.icon)" :size="22" class="text-primary" />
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
            <SiteLogo :src="logo" :name="brand" />
            <button type="button" class="grid size-10 place-items-center rounded-full bg-mist-strong" aria-label="بستن منو" @click="drawer = false"><AppIcon name="close" :size="20" /></button>
          </div>
          <button type="button" class="mt-6 flex h-12 items-center gap-3 rounded-full bg-primary px-5 text-[14px] font-bold text-on-primary" :aria-expanded="drawerCats" @click="drawerCats = !drawerCats">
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
            <li v-for="link in links" :key="link.label">
              <SmartLink :to="link.href" class="flex h-12 items-center rounded-control px-4 text-[14px]" :class="isActive(link.href) ? 'bg-primary-pale/60 font-bold text-primary' : 'hover:bg-mist'">{{ link.label }}</SmartLink>
            </li>
            <li v-for="q in quickLinks" :key="q.label">
              <SmartLink :to="q.href" class="flex h-12 items-center gap-2.5 rounded-control px-4 text-[14px] hover:bg-mist"><AppIcon :name="icon(q.icon)" :size="20" class="text-primary" /> {{ q.label }}</SmartLink>
            </li>
            <li><SmartLink :to="wishlistHref" class="flex h-12 items-center gap-2.5 rounded-control px-4 text-[14px] hover:bg-mist"><AppIcon name="heart-outline" :size="20" class="text-primary" /> علاقه‌مندی‌ها</SmartLink></li>
            <li><SmartLink :to="compareHref" class="flex h-12 items-center gap-2.5 rounded-control px-4 text-[14px] hover:bg-mist"><AppIcon name="compare" :size="20" class="text-primary" /> مقایسهٔ کالاها</SmartLink></li>
          </ul>
          <div class="mt-auto space-y-2 pt-6">
            <a v-for="c in contacts" :key="c.label" :href="tel(c.value)" class="flex h-12 items-center justify-between rounded-control bg-mist px-4 text-[14px]">
              <span class="text-ink-muted">{{ c.label }}</span>
              <span class="flex items-center gap-2 font-bold">{{ c.value }} <AppIcon :name="icon(c.icon)" :size="20" class="text-primary" /></span>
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
