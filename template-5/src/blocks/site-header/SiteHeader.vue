<script setup lang="ts">
import { formatPrice, SmartLink, toFaDigits, useCatalog, type Category } from '@templates/core'
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { IconName } from '@/components/ui/icons'
import MixedText from '@/components/ui/MixedText.vue'
import SiteLogo from '@/components/ui/SiteLogo.vue'
import { searchProducts } from '@/composables/productSearch'
import { useShop } from '@/composables/useShop'
import type { NavItem, SiteHeaderProps } from '.'

const props = defineProps<SiteHeaderProps>()

const route = useRoute()
const router = useRouter()
const catalog = useCatalog()
const { cartCount, wishlistIds } = useShop()
const uid = useId()
const root = ref<HTMLElement | null>(null)

const parents = computed(() => catalog.value.categories.filter((c) => !c.parentId))
const childrenOf = (id: string) => catalog.value.categories.filter((c) => c.parentId === id)
const familyIds = (id: string) => [id, ...childrenOf(id).map((c) => c.id)]
const icon = (c: Category) => (c.icon ?? 'grid') as IconName
const badge = (n: number) => (n > 99 ? '۹۹+' : toFaDigits(n))

const pathOf = (href: string) => href.split(/[?#]/)[0]!
const isActive = (item: NavItem) => {
  const hrefs = [item.href, ...(item.children ?? []).map((c) => c.href)].map(pathOf)
  return hrefs.some((p) => (p === '/' ? route.path === '/' : route.path === p || route.path.startsWith(`${p}/`)))
}

/* ── menus: hover opens on desktop, click / keyboard toggles ───── */
const menu = ref<string | null>(null)
let closeTimer: ReturnType<typeof setTimeout> | undefined
function hoverOpen(id: string) {
  clearTimeout(closeTimer)
  menu.value = id
}
function hoverClose() {
  clearTimeout(closeTimer)
  closeTimer = setTimeout(() => (menu.value = null), 140)
}
const toggle = (id: string) => (menu.value = menu.value === id ? null : id)

/* ── search with a category filter and suggestions ─────────────── */
const query = ref(typeof route.query.q === 'string' ? route.query.q : '')
const searchCat = ref('')
const focused = ref(false)
const active = ref(-1)
const suggestions = computed(() => {
  if (query.value.trim().length < 2) return []
  const ids = searchCat.value ? familyIds(searchCat.value) : null
  return searchProducts(catalog.value, query.value)
    .filter((p) => !ids || ids.includes(p.categoryId))
    .slice(0, 5)
})
const showSuggest = computed(() => focused.value && query.value.trim().length >= 2)
watch(query, () => (active.value = -1))

function submitSearch() {
  const pick = suggestions.value[active.value]
  focused.value = false
  if (pick) return router.push(`/product/${pick.slug}`)
  const q = query.value.trim()
  const cat = catalog.value.categories.find((c) => c.id === searchCat.value)
  router.push({ path: cat ? `/shop/${cat.slug}` : '/shop', query: q ? { q } : {} })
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
const onSearchBlur = () => setTimeout(() => (focused.value = false), 120)

/* ── drawer (below lg) ─────────────────────────────────────────── */
const drawer = ref(false)
const drawerOpen = ref<string | null>(null)
const drawerToggle = (id: string) => (drawerOpen.value = drawerOpen.value === id ? null : id)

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
  clearTimeout(closeTimer)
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
const menuTransition = {
  enterActiveClass: 'transition duration-150 ease-out',
  enterFromClass: 'opacity-0 translate-y-1',
  leaveActiveClass: 'transition duration-100',
  leaveToClass: 'opacity-0',
}
</script>

<template>
  <header ref="root" class="relative z-40 bg-canvas">
    <!-- ── row 1: logo, search, wishlist, cart, login ───────────── -->
    <div class="page-container">
      <div class="flex h-[68px] items-center gap-3 border-b border-line sm:h-[76px] lg:h-[86px] lg:gap-8 xl:gap-12">
        <button type="button" class="grid size-10 shrink-0 place-items-center rounded-full bg-mist-strong text-ink lg:hidden" :aria-expanded="drawer" aria-label="منو" @click="drawer = true">
          <AppIcon name="menu" :size="21" />
        </button>
        <SmartLink to="/" class="shrink-0 max-lg:me-auto" :aria-label="brand"><SiteLogo :src="logo" :name="brand" :latin="brandLatin" /></SmartLink>

        <!-- search (desktop) -->
        <form role="search" class="relative hidden max-w-[640px] flex-1 lg:block" @submit.prevent="submitSearch">
          <div class="flex h-12 items-center gap-2 rounded-full bg-mist ps-1.5 pe-1.5 transition focus-within:ring-2 focus-within:ring-primary/35">
            <label class="relative shrink-0">
              <span class="sr-only">دسته‌بندی جستجو</span>
              <select
                v-model="searchCat"
                class="h-9 cursor-pointer appearance-none rounded-full border border-line-strong/80 bg-surface ps-4 pe-9 text-[12.5px] text-ink outline-none focus-visible:border-primary"
              >
                <option value="">{{ searchCategoryLabel }}</option>
                <option v-for="c in parents" :key="c.id" :value="c.id">{{ c.title }}</option>
              </select>
              <AppIcon name="chevron-down" :size="13" class="pointer-events-none absolute top-1/2 end-3.5 -translate-y-1/2 text-ink" />
            </label>
            <input
              v-model="query"
              type="search"
              class="h-full min-w-0 flex-1 bg-transparent px-2 text-[13.5px] outline-none placeholder:text-ink"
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
            <button type="submit" class="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-on-primary shadow-glow transition hover:bg-primary-deep" aria-label="جستجو">
              <AppIcon name="search" :size="17" />
            </button>
          </div>
          <Transition v-bind="menuTransition">
            <div v-if="showSuggest" :id="`${uid}-suggest`" role="listbox" class="absolute top-full right-0 z-20 mt-2 w-full overflow-hidden rounded-card bg-surface p-2 shadow-float ring-1 ring-line">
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
              <button type="submit" class="mt-1 flex w-full items-center justify-center gap-2 rounded-control py-2.5 text-[13px] font-bold text-primary hover:bg-primary-pale">
                همهٔ نتایج برای «{{ query.trim() }}» <AppIcon name="arrow-left" :size="16" />
              </button>
            </div>
          </Transition>
        </form>

        <!-- wishlist, cart, login -->
        <div class="flex shrink-0 items-center gap-1 sm:gap-2 lg:ms-auto lg:gap-3">
          <SmartLink :to="wishlistHref" class="grid size-10 place-items-center rounded-full text-heading transition hover:bg-mist" :aria-label="`علاقه‌مندی‌ها (${toFaDigits(wishlistIds.length)} کالا)`">
            <AppIcon name="heart" :size="23" />
          </SmartLink>
          <span class="hidden h-7 w-px bg-line sm:block" aria-hidden="true" />
          <SmartLink :to="cartHref" class="relative grid size-10 place-items-center rounded-full text-heading transition hover:bg-mist" :aria-label="`سبد خرید (${toFaDigits(cartCount)} کالا)`">
            <AppIcon name="cart-filled" :size="23" />
            <span v-if="cartCount" class="absolute top-0.5 -right-0.5 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-primary px-1 text-[10px] leading-none font-bold text-on-primary ring-2 ring-canvas">{{ badge(cartCount) }}</span>
          </SmartLink>
          <SmartLink
            :to="accountHref"
            class="ms-1 hidden h-11 items-center gap-2.5 rounded-full bg-primary ps-6 pe-7 text-[14px] font-medium text-on-primary shadow-glow transition hover:bg-primary-deep sm:flex lg:h-[46px] lg:ps-7 lg:pe-9 xl:ps-9 xl:pe-11"
          >
            <AppIcon name="users" :size="19" />
            {{ loginLabel }}
          </SmartLink>
        </div>
      </div>
    </div>

    <!-- search (below lg) -->
    <form role="search" class="page-container pt-3 lg:hidden" @submit.prevent="submitSearch">
      <label class="flex h-12 items-center gap-2 rounded-full bg-mist ps-4 pe-1.5">
        <input v-model="query" type="search" class="h-full min-w-0 flex-1 bg-transparent text-[14px] outline-none placeholder:text-ink-muted" :placeholder="searchPlaceholder" aria-label="جستجوی محصولات" />
        <button type="submit" class="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-on-primary" aria-label="جستجو"><AppIcon name="search" :size="17" /></button>
      </label>
    </form>

    <!-- ── row 2: categories, menu, socials (lg+) ───────────────── -->
    <div class="page-container relative hidden lg:block">
      <div class="flex h-[66px] items-center gap-6 xl:gap-8">
        <div class="relative h-full" @mouseenter="hoverOpen('categories')" @mouseleave="hoverClose">
          <button
            type="button"
            class="flex h-full items-center gap-2.5 text-[14px] font-bold whitespace-nowrap text-primary xl:text-[15px]"
            :aria-expanded="menu === 'categories'"
            :aria-controls="`${uid}-cats`"
            @click.stop="toggle('categories')"
          >
            <AppIcon name="dots-grid" :size="21" class="text-heading" />
            {{ categoriesLabel }}
          </button>
        </div>
        <span class="h-6 w-px bg-line" aria-hidden="true" />

        <nav aria-label="منوی اصلی" class="h-full">
          <ul class="flex h-full items-center gap-6 text-[14px] whitespace-nowrap xl:gap-9 xl:text-[14.5px]">
            <li v-for="(item, i) in links" :key="item.label" class="relative h-full" @mouseenter="item.children?.length && hoverOpen(`nav-${i}`)" @mouseleave="item.children?.length && hoverClose()">
              <button
                v-if="item.children?.length"
                type="button"
                class="nav-link flex h-full items-center gap-1.5"
                :class="isActive(item) ? 'is-active text-heading' : 'text-ink/85 hover:text-heading'"
                :aria-expanded="menu === `nav-${i}`"
                :aria-controls="`${uid}-nav-${i}`"
                @click.stop="toggle(`nav-${i}`)"
              >
                {{ item.label }}
                <AppIcon name="chevron-down" :size="12" class="transition-transform" :class="menu === `nav-${i}` && 'rotate-180'" />
              </button>
              <SmartLink
                v-else
                :to="item.href"
                class="nav-link flex h-full items-center"
                :class="isActive(item) ? 'is-active text-heading' : 'text-ink/85 hover:text-heading'"
                :aria-current="isActive(item) ? 'page' : undefined"
                >{{ item.label }}</SmartLink
              >
              <Transition v-bind="menuTransition">
                <ul v-if="item.children?.length && menu === `nav-${i}`" :id="`${uid}-nav-${i}`" class="absolute top-[calc(100%-6px)] right-0 z-20 min-w-[13.5rem] rounded-card bg-surface p-2 shadow-float ring-1 ring-line">
                  <li v-for="c in item.children" :key="c.label">
                    <SmartLink :to="c.href" class="flex h-10 items-center gap-2 rounded-control px-3 text-[13px] text-ink transition hover:bg-mist hover:text-primary">
                      <span class="size-1.5 rounded-full bg-mint-deep" aria-hidden="true" />{{ c.label }}
                    </SmartLink>
                  </li>
                </ul>
              </Transition>
            </li>
          </ul>
        </nav>

        <ul class="ms-auto hidden items-center gap-2.5 xl:flex">
          <li v-for="s in socials" :key="s.label">
            <a :href="s.href" target="_blank" rel="noopener" class="grid size-[34px] place-items-center rounded-full bg-mist-strong text-heading transition hover:bg-primary hover:text-on-primary" :aria-label="s.label">
              <AppIcon :name="s.icon" :size="17" />
            </a>
          </li>
        </ul>
      </div>

      <!-- category mega menu -->
      <Transition v-bind="menuTransition">
        <div
          v-if="menu === 'categories'"
          :id="`${uid}-cats`"
          class="absolute inset-x-[var(--page-gutter)] top-[calc(100%-8px)] min-[96rem]:inset-x-0 z-20 rounded-panel bg-surface p-6 shadow-float ring-1 ring-line"
          @mouseenter="hoverOpen('categories')"
          @mouseleave="hoverClose"
        >
          <ul class="grid grid-cols-4 gap-x-6 gap-y-7">
            <li v-for="c in parents" :key="c.id">
              <RouterLink :to="`/shop/${c.slug}`" class="group flex items-center gap-3">
                <span class="grid size-11 shrink-0 place-items-center rounded-full bg-mint text-heading transition group-hover:bg-primary group-hover:text-on-primary">
                  <AppIcon :name="icon(c)" :size="24" />
                </span>
                <span class="text-[14px] font-bold text-heading transition group-hover:text-primary">{{ c.title }}</span>
              </RouterLink>
              <ul v-if="childrenOf(c.id).length" class="mt-3 space-y-1 ps-14">
                <li v-for="s in childrenOf(c.id)" :key="s.id">
                  <RouterLink :to="`/shop/${s.slug}`" class="block py-1 text-[13px] text-ink/75 transition hover:text-primary">{{ s.title }}</RouterLink>
                </li>
              </ul>
            </li>
          </ul>
          <RouterLink to="/shop" class="mt-6 flex items-center justify-center gap-2 rounded-control bg-mist py-3 text-[13px] font-bold transition hover:bg-mist-strong">
            مشاهدهٔ همهٔ محصولات <AppIcon name="arrow-left" :size="16" class="text-primary" />
          </RouterLink>
        </div>
      </Transition>
    </div>

    <!-- ── drawer ───────────────────────────────────────────────── -->
    <Transition enter-active-class="transition-opacity duration-200" enter-from-class="opacity-0" leave-active-class="transition-opacity duration-200" leave-to-class="opacity-0">
      <div v-if="drawer" class="fixed inset-0 z-50 bg-black/40 lg:hidden" @click.self="drawer = false">
        <aside class="drawer-panel absolute inset-y-0 start-0 flex w-[min(340px,88vw)] flex-col overflow-y-auto bg-canvas p-5 shadow-float" aria-label="منو">
          <div class="flex items-center justify-between gap-3">
            <SiteLogo :src="logo" :name="brand" :latin="brandLatin" size="sm" />
            <button type="button" class="grid size-10 shrink-0 place-items-center rounded-full bg-mist-strong" aria-label="بستن منو" @click="drawer = false"><AppIcon name="close" :size="20" /></button>
          </div>
          <SmartLink :to="accountHref" class="mt-6 flex h-12 items-center justify-center gap-2.5 rounded-full bg-primary text-[14px] font-medium text-on-primary shadow-glow">
            <AppIcon name="users" :size="19" /> {{ loginLabel }}
          </SmartLink>

          <button type="button" class="mt-4 flex h-12 items-center gap-3 rounded-control bg-mist px-4 text-[14px] font-bold text-primary" :aria-expanded="drawerOpen === 'cats'" @click="drawerToggle('cats')">
            <AppIcon name="dots-grid" :size="19" class="text-heading" /> {{ categoriesLabel }}
            <AppIcon name="chevron-down" :size="13" class="ms-auto text-ink transition-transform" :class="drawerOpen === 'cats' && 'rotate-180'" />
          </button>
          <ul v-if="drawerOpen === 'cats'" class="mt-1 space-y-0.5">
            <li v-for="c in parents" :key="c.id">
              <RouterLink :to="`/shop/${c.slug}`" class="flex h-11 items-center gap-3 rounded-control px-3 text-[14px] hover:bg-mist">
                <AppIcon :name="icon(c)" :size="22" class="text-primary" /> {{ c.title }}
              </RouterLink>
            </li>
          </ul>

          <ul class="mt-3 space-y-0.5">
            <li v-for="(item, i) in links" :key="item.label">
              <template v-if="item.children?.length">
                <button type="button" class="flex h-12 w-full items-center rounded-control px-4 text-[14px]" :class="isActive(item) ? 'font-bold text-primary' : 'hover:bg-mist'" :aria-expanded="drawerOpen === `nav-${i}`" @click="drawerToggle(`nav-${i}`)">
                  {{ item.label }}
                  <AppIcon name="chevron-down" :size="13" class="ms-auto transition-transform" :class="drawerOpen === `nav-${i}` && 'rotate-180'" />
                </button>
                <ul v-if="drawerOpen === `nav-${i}`" class="mb-1 space-y-0.5 border-s-2 border-mint ps-2 ms-4">
                  <li v-for="c in item.children" :key="c.label">
                    <SmartLink :to="c.href" class="flex h-10 items-center rounded-control px-3 text-[13.5px] text-ink/85 hover:bg-mist">{{ c.label }}</SmartLink>
                  </li>
                </ul>
              </template>
              <SmartLink v-else :to="item.href" class="flex h-12 items-center rounded-control px-4 text-[14px]" :class="isActive(item) ? 'bg-primary-pale font-bold text-primary' : 'hover:bg-mist'">{{ item.label }}</SmartLink>
            </li>
            <li><SmartLink to="/compare" class="flex h-12 items-center gap-2.5 rounded-control px-4 text-[14px] hover:bg-mist"><AppIcon name="compare" :size="20" class="text-primary" /> مقایسهٔ کالاها</SmartLink></li>
          </ul>

          <ul class="mt-auto flex flex-wrap justify-center gap-2.5 pt-6">
            <li v-for="s in socials" :key="s.label">
              <a :href="s.href" target="_blank" rel="noopener" class="grid size-10 place-items-center rounded-full bg-mist-strong text-heading" :aria-label="s.label"><AppIcon :name="s.icon" :size="18" /></a>
            </li>
          </ul>
        </aside>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
/* the short green bar under the current menu item */
.nav-link {
  position: relative;
}
.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0.85rem;
  left: 50%;
  width: 1.25rem;
  height: 3px;
  border-radius: 999px;
  background: var(--theme-primary);
  translate: -50% 0;
  scale: 0 1;
  transition: scale 0.2s ease;
}
.nav-link.is-active::after,
.nav-link:hover::after {
  scale: 1 1;
}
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
