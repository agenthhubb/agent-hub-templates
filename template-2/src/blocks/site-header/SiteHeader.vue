<script setup lang="ts">
import { formatPrice, SmartLink, useCatalog } from '@templates/core'
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { IconName } from '@/components/ui/icons'
import SiteLogo from '@/components/ui/SiteLogo.vue'
import { searchProducts } from '@/composables/productSearch'
import { useShop } from '@/composables/useShop'
import type { SiteHeaderProps } from '.'

defineProps<SiteHeaderProps>()

const route = useRoute()
const router = useRouter()
const catalog = useCatalog()
const { cartCount, compareIds, wishlistIds } = useShop()
const uid = useId()

type Menu = 'categories' | 'brands' | 'notices' | null
const menu = ref<Menu>(null)
const drawer = ref(false)
const drawerCats = ref(false)
const root = ref<HTMLElement | null>(null)
const readNotices = ref(false)

const toggle = (m: Exclude<Menu, null>) => (menu.value = menu.value === m ? null : m)
const isActive = (href: string) => {
  const path = href.split('?')[0]!
  return path === '/' ? route.path === '/' : route.path === path || route.path.startsWith(`${path}/`)
}
const countIn = (id: string) => catalog.value.products.filter((p) => p.categoryId === id).length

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
watch(menu, (m) => {
  if (m === 'notices') readNotices.value = true
})

const socialIcon = (icon: string) => icon as IconName
const badge = (n: number) => (n > 99 ? '۹۹+' : formatPrice(n))
</script>

<template>
  <header ref="root" class="page-container relative z-40 pt-3 md:pt-5 xl:pt-7">
    <div class="rounded-panel bg-surface px-4 py-3 shadow-soft ring-1 ring-line/60 md:px-6 md:py-5 xl:px-8 xl:py-6">
      <!-- top bar -->
      <div class="hidden items-center justify-between lg:flex">
        <ul class="flex items-center gap-4">
          <li v-for="s in socials" :key="s.icon">
            <SmartLink :to="s.href" class="text-ink transition hover:text-primary" :aria-label="s.label"><AppIcon :name="socialIcon(s.icon)" :size="19" /></SmartLink>
          </li>
        </ul>
        <a :href="`tel:${phone.replace(/[^\d۰-۹+]/g, '')}`" class="flex items-center gap-3 text-[16px] font-bold tracking-wide transition hover:text-primary">
          <span dir="ltr">{{ phone }}</span>
          <AppIcon name="phone-call" :size="22" />
        </a>
      </div>

      <!-- main row -->
      <div class="flex items-center gap-3 lg:mt-5 lg:gap-8">
        <button
          type="button"
          class="grid size-10 shrink-0 place-items-center rounded-chip bg-mist lg:hidden"
          :aria-expanded="drawer"
          aria-label="منو"
          @click="drawer = true"
        >
          <AppIcon name="menu" :size="22" />
        </button>
        <SmartLink to="/" class="shrink-0" :aria-label="brand"><SiteLogo :src="logo" :name="brand" /></SmartLink>

        <!-- search (desktop) -->
        <form role="search" class="relative hidden max-w-[525px] flex-1 lg:block" @submit.prevent="submitSearch">
          <div class="flex h-[54px] items-center gap-3 rounded-control bg-mist px-5 xl:h-[60px]">
            <AppIcon name="search" :size="21" class="shrink-0" />
            <input
              v-model="query"
              type="search"
              class="h-full min-w-0 flex-1 bg-transparent text-[14px] outline-none placeholder:text-ink-muted"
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
          </div>
          <Transition enter-active-class="transition duration-150" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
            <div v-if="showSuggest" :id="`${uid}-suggest`" role="listbox" class="absolute inset-x-0 top-full mt-2 overflow-hidden rounded-card bg-surface p-2 shadow-float ring-1 ring-line">
              <RouterLink
                v-for="(p, i) in suggestions"
                :id="`${uid}-s${i}`"
                :key="p.id"
                :to="`/product/${p.slug}`"
                role="option"
                :aria-selected="i === active"
                class="flex items-center gap-3 rounded-chip p-2 transition"
                :class="i === active ? 'bg-mist' : 'hover:bg-mist'"
              >
                <img :src="p.images[0]" alt="" class="size-12 shrink-0 rounded-chip bg-mist object-contain p-1" />
                <span class="line-clamp-1 min-w-0 flex-1 text-[13px] font-medium">{{ p.title }}</span>
                <span class="shrink-0 text-[12px] font-bold">{{ formatPrice(p.price) }} <span class="font-normal text-ink-muted">تومان</span></span>
              </RouterLink>
              <p v-if="!suggestions.length" class="px-3 py-4 text-center text-[13px] text-ink-muted">محصولی با این نام پیدا نشد</p>
              <button type="submit" class="mt-1 flex w-full items-center justify-center gap-2 rounded-chip py-2.5 text-[13px] font-bold text-primary hover:bg-primary-pale">
                همهٔ نتایج برای «{{ query.trim() }}» <AppIcon name="arrow-left" :size="16" />
              </button>
            </div>
          </Transition>
        </form>

        <!-- actions -->
        <div class="ms-auto flex items-center gap-1.5 sm:gap-3 xl:gap-4">
          <div class="relative hidden lg:block">
            <button
              type="button"
              class="relative grid size-10 place-items-center rounded-full transition hover:bg-mist"
              :aria-expanded="menu === 'notices'"
              aria-haspopup="true"
              aria-label="اعلان‌ها"
              @click.stop="toggle('notices')"
            >
              <AppIcon name="bell" :size="22" />
              <span v-if="notices.length && !readNotices" class="absolute top-2 right-2.5 size-2 rounded-full bg-primary ring-2 ring-surface" />
            </button>
            <Transition enter-active-class="transition duration-150" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
              <div v-if="menu === 'notices'" class="absolute top-full left-0 mt-3 w-[340px] rounded-card bg-surface p-3 shadow-float ring-1 ring-line">
                <p class="px-2 pt-1 pb-2 text-[14px] font-black">اعلان‌ها</p>
                <ul>
                  <li v-for="n in notices" :key="n.title">
                    <SmartLink :to="n.href" class="flex gap-3 rounded-chip p-2.5 transition hover:bg-mist">
                      <span class="mt-1.5 size-2 shrink-0 rounded-full bg-primary" />
                      <span class="min-w-0">
                        <span class="block text-[13px] font-bold">{{ n.title }}</span>
                        <span class="mt-0.5 block text-[12px] leading-[1.8] text-ink-muted">{{ n.text }}</span>
                        <span class="mt-1 block text-[11px] text-ink-muted/80">{{ n.time }}</span>
                      </span>
                    </SmartLink>
                  </li>
                </ul>
              </div>
            </Transition>
          </div>
          <SmartLink :to="compareHref" class="relative hidden size-10 place-items-center rounded-full transition hover:bg-mist lg:grid" :aria-label="`مقایسه (${compareIds.length} کالا)`">
            <AppIcon name="compare" :size="22" />
            <span v-if="compareIds.length" class="absolute -top-0.5 -right-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-accent px-1 text-[10px] font-bold text-on-accent">{{ badge(compareIds.length) }}</span>
          </SmartLink>
          <SmartLink :to="wishlistHref" class="relative hidden size-10 place-items-center rounded-full transition hover:bg-mist sm:grid" :aria-label="`علاقه‌مندی‌ها (${wishlistIds.length})`">
            <AppIcon name="heart-outline" :size="23" />
            <span v-if="wishlistIds.length" class="absolute -top-0.5 -right-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-accent px-1 text-[10px] font-bold text-on-accent">{{ badge(wishlistIds.length) }}</span>
          </SmartLink>
          <SmartLink :to="accountHref" class="grid size-10 place-items-center rounded-control border border-line transition hover:border-ink/30 md:size-12" aria-label="ورود / حساب کاربری">
            <AppIcon name="user" :size="22" />
          </SmartLink>
          <SmartLink :to="cartHref" class="group flex items-center gap-3 rounded-control bg-mist/70 p-0 sm:pe-4 lg:p-1 lg:pe-5" :aria-label="`${cartLabel} (${cartCount} کالا)`">
            <span class="relative grid size-10 place-items-center rounded-control bg-primary/40 text-primary-deep transition group-hover:bg-primary group-hover:text-on-primary md:size-12">
              <AppIcon name="cart" :size="23" />
              <span v-if="cartCount" class="absolute -top-1.5 -right-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[11px] font-bold text-on-primary ring-2 ring-surface">{{ badge(cartCount) }}</span>
            </span>
            <span class="hidden text-[14px] font-medium sm:inline">{{ cartLabel }}</span>
          </SmartLink>
        </div>
      </div>

      <!-- search (mobile) -->
      <form role="search" class="mt-3 lg:hidden" @submit.prevent="submitSearch">
        <label class="flex h-12 items-center gap-3 rounded-control bg-mist px-4">
          <AppIcon name="search" :size="20" class="shrink-0" />
          <input v-model="query" type="search" class="h-full min-w-0 flex-1 bg-transparent text-[14px] outline-none placeholder:text-ink-muted" :placeholder="searchPlaceholder" aria-label="جستجوی محصولات" />
        </label>
      </form>

      <!-- nav row -->
      <nav class="mt-5 hidden items-center gap-6 lg:flex xl:gap-9" aria-label="منوی اصلی">
        <div class="relative">
          <button
            type="button"
            class="flex h-[54px] items-center gap-3 rounded-control bg-mist px-5 text-[15px] font-medium transition hover:bg-mist-strong xl:h-[58px]"
            :aria-expanded="menu === 'categories'"
            aria-haspopup="true"
            @click.stop="toggle('categories')"
          >
            <AppIcon name="layers" :size="24" />
            {{ categoriesLabel }}
            <AppIcon name="chevron-down" :size="14" class="transition-transform" :class="menu === 'categories' && 'rotate-180'" />
          </button>
          <Transition enter-active-class="transition duration-150" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
            <div v-if="menu === 'categories'" class="absolute top-full right-0 mt-3 w-[640px] rounded-card bg-surface p-4 shadow-float ring-1 ring-line">
              <ul class="grid grid-cols-2 gap-1">
                <li v-for="c in catalog.categories" :key="c.id">
                  <RouterLink :to="`/shop/${c.slug}`" class="group flex items-center gap-3 rounded-chip p-2.5 transition hover:bg-mist">
                    <span class="grid size-12 shrink-0 place-items-center rounded-chip bg-mist group-hover:bg-surface">
                      <img v-if="c.image" :src="c.image" alt="" class="size-10 object-contain" />
                    </span>
                    <span>
                      <span class="block text-[14px] font-bold">{{ c.title }}</span>
                      <span class="text-[12px] text-ink-muted">{{ formatPrice(countIn(c.id)) }} کالا</span>
                    </span>
                  </RouterLink>
                </li>
              </ul>
              <RouterLink to="/shop" class="mt-3 flex items-center justify-center gap-2 rounded-chip bg-mist py-3 text-[13px] font-bold transition hover:bg-mist-strong">
                مشاهدهٔ همهٔ محصولات <AppIcon name="arrow-left" :size="16" />
              </RouterLink>
            </div>
          </Transition>
        </div>

        <ul class="flex min-w-0 flex-1 items-center gap-6 text-[15px] whitespace-nowrap xl:gap-9">
          <li v-for="link in links" :key="link.label" class="relative">
            <button
              v-if="link.dropdown === 'brands'"
              type="button"
              class="flex items-center gap-1.5 transition hover:text-ink"
              :class="menu === 'brands' ? 'text-ink' : 'text-ink-muted'"
              :aria-expanded="menu === 'brands'"
              aria-haspopup="true"
              @click.stop="toggle('brands')"
            >
              {{ link.label }} <AppIcon name="chevron-down" :size="13" class="transition-transform" :class="menu === 'brands' && 'rotate-180'" />
            </button>
            <SmartLink v-else :to="link.href" class="transition hover:text-ink" :class="isActive(link.href) ? 'font-medium text-ink' : 'text-ink-muted'">{{ link.label }}</SmartLink>
            <Transition enter-active-class="transition duration-150" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
              <div v-if="link.dropdown === 'brands' && menu === 'brands'" class="absolute top-full right-0 mt-4 w-[420px] rounded-card bg-surface p-4 shadow-float ring-1 ring-line">
                <ul class="grid grid-cols-2 gap-2">
                  <li v-for="b in catalog.brands" :key="b.id">
                    <RouterLink :to="{ path: '/shop', query: { brand: b.slug ?? b.id } }" class="flex h-14 items-center gap-3 rounded-chip bg-mist px-3 transition hover:bg-mist-strong">
                      <img v-if="b.logo" :src="b.logo" alt="" class="h-6 w-20 object-contain" />
                      <span class="text-[13px] font-bold">{{ b.name }}</span>
                    </RouterLink>
                  </li>
                </ul>
              </div>
            </Transition>
          </li>
        </ul>

        <SmartLink :to="discounts.href" class="flex h-[54px] items-center gap-2.5 rounded-control bg-primary-pale/50 px-5 text-[15px] font-bold text-primary-deep transition hover:bg-primary-pale xl:h-[58px]">
          <AppIcon name="discount" :size="22" />
          {{ discounts.label }}
        </SmartLink>
      </nav>
    </div>

    <!-- mobile drawer -->
    <Transition enter-active-class="transition-opacity duration-200" enter-from-class="opacity-0" leave-active-class="transition-opacity duration-200" leave-to-class="opacity-0">
      <div v-if="drawer" class="fixed inset-0 z-50 bg-ink/40 lg:hidden" @click.self="drawer = false">
        <aside class="drawer-panel absolute inset-y-0 start-0 flex w-[min(340px,88vw)] flex-col overflow-y-auto bg-canvas p-5 shadow-float" aria-label="منو">
          <div class="flex items-center justify-between">
            <SiteLogo :src="logo" :name="brand" />
            <button type="button" class="grid size-10 place-items-center rounded-chip bg-mist" aria-label="بستن منو" @click="drawer = false"><AppIcon name="close" :size="20" /></button>
          </div>
          <button type="button" class="mt-6 flex h-12 items-center gap-3 rounded-control bg-mist px-4 text-[14px] font-bold" :aria-expanded="drawerCats" @click="drawerCats = !drawerCats">
            <AppIcon name="layers" :size="22" /> {{ categoriesLabel }}
            <AppIcon name="chevron-down" :size="14" class="ms-auto transition-transform" :class="drawerCats && 'rotate-180'" />
          </button>
          <ul v-if="drawerCats" class="mt-2 space-y-1 ps-3">
            <li v-for="c in catalog.categories" :key="c.id">
              <RouterLink :to="`/shop/${c.slug}`" class="flex h-11 items-center gap-3 rounded-chip px-3 text-[14px] hover:bg-mist">
                <img v-if="c.image" :src="c.image" alt="" class="size-7 object-contain" /> {{ c.title }}
              </RouterLink>
            </li>
          </ul>
          <ul class="mt-3 space-y-1">
            <li v-for="link in links" :key="link.label">
              <SmartLink :to="link.href" class="flex h-12 items-center rounded-chip px-4 text-[14px]" :class="isActive(link.href) && !link.dropdown ? 'bg-primary font-bold text-on-primary' : 'hover:bg-mist'">{{ link.label }}</SmartLink>
            </li>
            <li><SmartLink :to="discounts.href" class="flex h-12 items-center gap-2 rounded-chip px-4 text-[14px] font-bold text-primary-deep hover:bg-primary-pale"><AppIcon name="discount" :size="20" /> {{ discounts.label }}</SmartLink></li>
            <li><SmartLink :to="wishlistHref" class="flex h-12 items-center gap-2 rounded-chip px-4 text-[14px] hover:bg-mist"><AppIcon name="heart-outline" :size="20" /> علاقه‌مندی‌ها</SmartLink></li>
            <li><SmartLink :to="compareHref" class="flex h-12 items-center gap-2 rounded-chip px-4 text-[14px] hover:bg-mist"><AppIcon name="compare" :size="20" /> مقایسهٔ کالاها</SmartLink></li>
          </ul>
          <div class="mt-auto pt-6">
            <a :href="`tel:${phone.replace(/[^\d۰-۹+]/g, '')}`" class="flex h-12 items-center justify-center gap-2 rounded-control bg-accent text-[15px] font-bold text-on-accent">
              <AppIcon name="phone-call" :size="20" /> <span dir="ltr">{{ phone }}</span>
            </a>
            <ul class="mt-4 flex justify-center gap-4">
              <li v-for="s in socials" :key="s.icon">
                <SmartLink :to="s.href" class="grid size-10 place-items-center rounded-full bg-mist" :aria-label="s.label"><AppIcon :name="socialIcon(s.icon)" :size="19" /></SmartLink>
              </li>
            </ul>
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
