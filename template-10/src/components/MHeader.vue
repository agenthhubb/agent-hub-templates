<script setup lang="ts">
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { categories, fa, useAuth, useCart, useTheme } from '@templates/storefront'
import MLogo from '@/components/MLogo.vue'
import { useUi } from '@/composables/useUi'

const { dark, toggle } = useTheme()
const cart = useCart()
const auth = useAuth()
const { bagOpen, menuOpen, findOpen } = useUi()
const route = useRoute()
watch(() => route.fullPath, () => (menuOpen.value = false))
const nav = [['/shop', 'همه'], ['/shop?category=audio', 'صدا'], ['/shop?category=watch', 'ساعت'], ['/shop?category=laptop', 'کار'], ['/blog', 'یادداشت‌ها']]
const on = (to: string) => route.fullPath === to
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-rule bg-bg">
    <div class="frame grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-4 text-sm">
      <nav class="hidden items-center gap-6 lg:flex" aria-label="اصلی">
        <RouterLink v-for="n in nav" :key="n[0]" :to="n[0]" class="m-link" :class="on(n[0]) && 'on'">{{ n[1] }}</RouterLink>
      </nav>
      <button class="justify-self-start text-sm font-semibold lg:hidden" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">{{ menuOpen ? 'بستن' : 'منو' }}</button>
      <MLogo />
      <div class="flex items-center justify-end gap-5">
        <button class="m-link hidden sm:block" @click="findOpen = true">جستجو</button>
        <button class="m-link hidden md:block" @click="toggle">{{ dark ? 'روشن' : 'تیره' }}</button>
        <RouterLink :to="auth.loggedIn.value ? '/account' : '/auth'" class="m-link hidden md:block">{{ auth.loggedIn.value ? 'حساب' : 'ورود' }}</RouterLink>
        <button class="m-link font-semibold" @click="bagOpen = true">سبد (<span class="num">{{ fa(cart.count.value) }}</span>)</button>
      </div>
    </div>
    <Transition name="down">
      <div v-if="menuOpen" class="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto border-b border-rule bg-bg lg:hidden">
        <nav class="frame ruled py-4">
          <RouterLink v-for="(c, i) in categories" :key="c.slug" :to="`/shop?category=${c.slug}`" class="flex items-baseline gap-4 py-3.5 text-2xl font-black"><span class="num text-xs font-normal text-mute">{{ fa(String(i + 1).padStart(2, '0')) }}</span>{{ c.title }}</RouterLink>
        </nav>
        <div class="frame grid grid-cols-2 gap-y-3 border-t border-soft py-6 text-sm">
          <RouterLink v-for="l in [['/blog', 'یادداشت‌ها'], ['/compare', 'مقایسه'], ['/about', 'درباره'], ['/contact', 'تماس'], ['/faq', 'پرسش‌ها'], ['/auth', 'ورود']]" :key="l[0]" :to="l[0]">{{ l[1] }}</RouterLink>
          <button class="text-right" @click="toggle">حالت {{ dark ? 'روشن' : 'تیره' }}</button>
        </div>
      </div>
    </Transition>
  </header>
</template>
