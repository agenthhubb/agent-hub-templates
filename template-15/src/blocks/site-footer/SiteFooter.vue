<script setup lang="ts">
import { SmartLink } from '@templates/core'
import { computed, ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import BrandMark from '@/components/ui/BrandMark.vue'
import SocialIcon from '@/components/ui/SocialIcon.vue'
import { groupBy } from '@/composables/groupBy'
import type { SiteFooterProps } from '.'
import CopyButton from './CopyButton.vue'

const props = defineProps<SiteFooterProps>()
const columns = computed(() => groupBy(props.links))
const expanded = ref(false)
const socialNames: Record<string, string> = { instagram: 'اینستاگرام', linkedin: 'لینکدین', x: 'ایکس', telegram: 'تلگرام', aparat: 'آپارات' }
</script>

<template>
  <footer class="bg-coal text-white">
    <div class="bg-canvas text-ink">
      <div class="rail flex flex-col gap-10 px-5 py-12 md:flex-row md:items-center md:justify-between md:p-20">
        <div>
          <SmartLink to="/" class="flex w-fit items-center gap-3"><BrandMark :src="logo" class="size-12" /><span class="text-[28px] font-black">{{ brand }}</span></SmartLink>
          <p class="mt-7 text-[1.75rem] leading-[1.5] font-extrabold md:text-[2.25rem]">{{ slogan }}<br /><span class="text-primary">{{ sloganEmphasis }}</span></p>
        </div>
        <ul class="flex flex-col gap-4">
          <li v-for="c in contacts" :key="c.label" class="flex items-center gap-4">
            <span class="grid size-12 shrink-0 place-items-center rounded-btn bg-primary-pale text-primary"><AppIcon :name="c.icon" :size="22" /></span>
            <a :href="c.href" class="min-w-0 flex-1 md:w-52"><span class="block text-xs text-ink-muted">{{ c.label }}</span><bdi class="block truncate text-end text-[17px] font-bold hover:text-primary" dir="ltr">{{ c.value }}</bdi></a>
            <CopyButton :value="c.value" :label="c.label" />
          </li>
        </ul>
      </div>
    </div>

    <div class="mx-auto max-w-[80rem] px-5 md:px-8">
      <div id="apps" class="flex scroll-mt-24 flex-col gap-12 border-b border-[#2c2c2c] py-14 lg:flex-row lg:justify-between lg:py-20">
        <div>
          <h2 class="font-bold">{{ appsTitle }}</h2>
          <ul class="mt-6 flex flex-wrap gap-4"><li v-for="a in apps" :key="a.label"><SmartLink :to="a.href" class="flex w-16 flex-col items-center gap-2 text-center text-xs text-white/60 transition hover:-translate-y-1 hover:text-white"><span class="grid size-14 place-items-center rounded-box bg-white text-[#17171a]"><AppIcon :name="a.icon" :size="27" :stroke="1.7" /></span>{{ a.label }}</SmartLink></li></ul>
        </div>
        <div>
          <h2 class="font-bold">{{ sealsTitle }}</h2>
          <ul class="mt-6 grid grid-cols-3 gap-3 sm:flex sm:flex-wrap sm:gap-4">
            <li v-for="s in seals" :key="s.label"><component :is="s.href ? 'a' : 'span'" :href="s.href || undefined" class="flex aspect-square w-full flex-col items-center justify-center gap-2 rounded-box bg-white p-2 text-center text-[11px] font-bold text-[#6a6a72] sm:size-[7.5rem]"><img v-if="s.image" :src="s.image" :alt="s.label" class="size-full object-contain" /><template v-else><AppIcon name="badge" :size="38" :stroke="1.3" class="text-[#b6b6be]" />{{ s.label }}</template></component></li>
          </ul>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-x-6 gap-y-10 border-b border-[#2c2c2c] py-14 md:grid-cols-3 lg:grid-cols-6">
        <nav v-for="(c, i) in columns" :key="c.title" :aria-label="c.title">
          <h2 class="font-bold">{{ c.title }}</h2>
          <ul class="mt-5 flex flex-col gap-3.5 text-sm"><li v-for="link in c.items" :key="link.label"><SmartLink :to="link.href" class="transition-colors" :class="i === columns.length - 1 ? 'font-bold hover:text-white/70' : 'text-white/60 hover:text-white'">{{ link.label }}</SmartLink></li></ul>
        </nav>
      </div>

      <div v-if="news.length" class="flex flex-col gap-4 border-b border-[#2c2c2c] py-8 text-sm md:flex-row md:items-center md:gap-10">
        <SmartLink v-for="n in news" :key="n.label" :to="n.href" class="text-white/60 transition-colors hover:text-white">{{ n.label }}</SmartLink>
        <SmartLink v-if="newsLabel" :to="newsHref" class="flex items-center gap-2 font-bold text-[#e39ad8] md:ms-auto" style="color: color-mix(in srgb, var(--theme-primary) 45%, #fff)">{{ newsLabel }}<AppIcon name="arrow-left" :size="16" /></SmartLink>
      </div>

      <div class="flex flex-col gap-10 py-12 lg:flex-row lg:justify-between">
        <div class="max-w-3xl">
          <div class="relative overflow-hidden transition-[max-height] duration-500" :style="{ maxHeight: expanded ? '40rem' : '6.5rem' }">
            <p class="text-sm leading-8 whitespace-pre-line text-white/60">{{ about }}</p>
            <i class="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-coal transition-opacity duration-300" :class="expanded && 'opacity-0'" aria-hidden="true" />
          </div>
          <button type="button" class="mt-4 flex items-center gap-1.5 text-sm font-bold" :aria-expanded="expanded" @click="expanded = !expanded">{{ expanded ? 'نمایش کمتر' : 'نمایش بیشتر' }}<AppIcon name="chevron-down" :size="16" class="transition-transform duration-300" :class="expanded && 'rotate-180'" /></button>
        </div>
        <ul class="flex gap-3"><li v-for="s in socials" :key="s.name"><a :href="s.href" class="grid size-11 place-items-center rounded-full border border-white/20 transition hover:border-white hover:bg-white hover:text-[#17171a]" :aria-label="socialNames[s.name] ?? s.name"><SocialIcon :name="s.name" class="size-5" /></a></li></ul>
      </div>
    </div>
    <p class="bg-canvas px-4 py-4 text-center text-[13px] font-medium text-ink">{{ copyright }}</p>
  </footer>
</template>
