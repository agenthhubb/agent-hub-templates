<script setup lang="ts">
import { SmartLink } from '@templates/core'
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'
import BrandLogo from '@/components/ui/BrandLogo.vue'
import { useShop } from '@/composables/useShop'
import type { SiteHeaderProps } from '.'

defineProps<SiteHeaderProps>()

const route = useRoute()
const router = useRouter()
const { cartCount } = useShop()

const drawerOpen = ref(false)
const searchOpen = ref(false)
const query = ref('')
const searchInput = ref<HTMLInputElement | null>(null)

const isActive = (href: string) => (href === '/' ? route.path === '/' : route.path.startsWith(href))

async function toggleSearch() {
  searchOpen.value = !searchOpen.value
  if (searchOpen.value) {
    await nextTick()
    searchInput.value?.focus()
  }
}

function submitSearch() {
  const q = query.value.trim()
  searchOpen.value = false
  router.push({ path: '/shop', query: q ? { q } : {} })
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    drawerOpen.value = false
    searchOpen.value = false
  }
}

watch(drawerOpen, (open) => {
  document.documentElement.style.overflow = open ? 'hidden' : ''
})
watch(
  () => route.fullPath,
  () => {
    drawerOpen.value = false
    searchOpen.value = false
  },
)
window.addEventListener('keydown', onKey)
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <header class="page-container relative z-30 pt-4 md:pt-6 xl:pt-10">
    <div class="flex h-16 items-center gap-6 md:h-[72px] xl:h-[78px]">
      <SmartLink to="/" class="shrink-0" :aria-label="brand">
        <BrandLogo :src="logo" :alt="brand" :tone="logoTone" class="h-10 w-auto text-ink md:h-11 xl:h-[46px]" />
      </SmartLink>

      <nav class="hidden min-w-0 flex-1 xl:block" aria-label="منوی اصلی">
        <ul class="flex items-center text-[15px] whitespace-nowrap">
          <li v-for="(link, i) in links" :key="link.href + link.label" class="flex items-center">
            <span v-if="i > 0" class="px-3 text-[18px] leading-none text-ink-muted/50" aria-hidden="true">·</span>
            <SmartLink
              :to="link.href"
              class="transition-colors duration-150"
              :class="isActive(link.href) ? 'font-medium text-ink' : 'text-ink-muted hover:text-ink'"
            >
              {{ link.label }}
            </SmartLink>
          </li>
        </ul>
      </nav>

      <div class="ms-auto flex items-center gap-3 md:gap-5">
        <button
          v-if="showSearch"
          type="button"
          class="grid size-10 place-items-center rounded-full text-ink transition hover:bg-tint-soft"
          :aria-expanded="searchOpen"
          aria-label="جستجو"
          @click="toggleSearch"
        >
          <AppIcon name="search" :size="22" />
        </button>
        <SmartLink v-if="showCart" :to="cartHref" class="relative grid size-10 place-items-center rounded-full text-ink transition hover:bg-tint-soft" :aria-label="`سبد خرید (${cartCount} کالا)`">
          <AppIcon name="cart" :size="24" />
          <span
            v-if="cartCount > 0"
            class="absolute top-1 right-0.5 grid size-3.5 place-items-center rounded-full bg-accent ring-2 ring-canvas"
            aria-hidden="true"
          >
            <AppIcon name="check" :size="9" class="text-on-accent" />
          </span>
        </SmartLink>
        <SmartLink
          :to="login.href"
          class="hidden h-12 items-center rounded-full bg-primary px-[26px] text-[15px] font-bold text-on-primary transition hover:brightness-[1.03] hover:shadow-card sm:inline-flex"
        >
          {{ login.label }}
        </SmartLink>
        <button
          type="button"
          class="grid size-11 place-items-center rounded-chip bg-tint-soft text-ink xl:hidden"
          :aria-expanded="drawerOpen"
          aria-label="منو"
          @click="drawerOpen = true"
        >
          <AppIcon name="menu" :size="22" />
        </button>
      </div>
    </div>

    <!-- search panel -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <form
        v-if="searchOpen"
        role="search"
        class="absolute inset-x-[var(--page-gutter)] top-full mt-2 flex items-center gap-3 rounded-control bg-surface p-2 shadow-float ring-1 ring-ink/5 2xl:inset-x-0"
        @submit.prevent="submitSearch"
      >
        <AppIcon name="search" :size="20" class="ms-3 text-ink-muted" />
        <input
          ref="searchInput"
          v-model="query"
          type="search"
          :placeholder="searchPlaceholder"
          class="h-11 min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-ink-muted"
        />
        <button type="submit" class="h-11 rounded-chip bg-primary px-5 text-[14px] font-bold text-on-primary">جستجو</button>
      </form>
    </Transition>

    <!-- mobile drawer -->
    <Transition enter-active-class="transition-opacity duration-200" enter-from-class="opacity-0" leave-active-class="transition-opacity duration-200" leave-to-class="opacity-0">
      <div v-if="drawerOpen" class="fixed inset-0 z-50 bg-ink/30 xl:hidden" @click.self="drawerOpen = false">
        <aside class="drawer-panel absolute inset-y-0 start-0 flex w-[min(320px,86vw)] flex-col bg-canvas p-6 shadow-float" aria-label="منو">
          <div class="flex items-center justify-between">
            <BrandLogo :src="logo" :alt="brand" :tone="logoTone" class="h-10 text-ink" />
            <button type="button" class="grid size-10 place-items-center rounded-chip bg-tint-soft" aria-label="بستن منو" @click="drawerOpen = false">
              <AppIcon name="close" :size="20" />
            </button>
          </div>
          <ul class="mt-8 space-y-1">
            <li v-for="link in links" :key="link.href + link.label">
              <SmartLink
                :to="link.href"
                class="flex h-12 items-center rounded-chip px-4 text-[15px]"
                :class="isActive(link.href) ? 'bg-primary font-bold text-on-primary' : 'text-ink hover:bg-tint-soft'"
              >
                {{ link.label }}
              </SmartLink>
            </li>
          </ul>
          <SmartLink :to="login.href" class="mt-auto flex h-12 items-center justify-center rounded-full bg-primary text-[15px] font-bold text-on-primary">
            {{ login.label }}
          </SmartLink>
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
