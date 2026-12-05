<script setup lang="ts">
import { formatDate, formatDayMonth, formatPrice, ProseText, RichText, SmartLink, useCatalog, useCurrentPost, useDocumentTitle } from '@templates/core'
import { computed, ref } from 'vue'
import SparkleStar from '@/components/decor/SparkleStar.vue'
import SwirlRings from '@/components/decor/SwirlRings.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { PostArticleProps } from '.'

const props = defineProps<PostArticleProps>()
const post = useCurrentPost()
const catalog = useCatalog()
useDocumentTitle(() => post.value?.title)

const latest = computed(() =>
  [...catalog.value.posts]
    .filter((p) => p.id !== post.value?.id)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 4),
)
const href = (slug: string) => `${props.blogHref.replace(/\/$/, '')}/${slug}`

const copied = ref(false)
const shareUrl = computed(() => (typeof window === 'undefined' ? '' : window.location.href))
async function copyLink() {
  try {
    await navigator.clipboard.writeText(shareUrl.value)
    copied.value = true
    setTimeout(() => (copied.value = false), 1600)
  } catch {
    /* clipboard blocked: nothing to do */
  }
}
</script>

<template>
  <section v-if="post" class="page-container">
    <nav class="text-[12px] text-ink-muted md:text-[13px]" aria-label="مسیر">
      <ol class="flex flex-wrap items-center gap-1.5">
        <li><SmartLink to="/" class="hover:text-ink">خانه</SmartLink></li>
        <li aria-hidden="true"><AppIcon name="chevron-left" :size="12" /></li>
        <li><SmartLink :to="blogHref" class="hover:text-ink">{{ blogLabel }}</SmartLink></li>
        <li aria-hidden="true"><AppIcon name="chevron-left" :size="12" /></li>
        <li class="line-clamp-1 text-ink/70" aria-current="page">{{ post.title }}</li>
      </ol>
    </nav>

    <div class="mt-6 grid items-start gap-10 md:mt-8" :class="showSidebar && 'lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_360px] xl:gap-16'">
      <article class="min-w-0">
        <header>
          <ul v-if="post.tags?.length" class="flex flex-wrap gap-2">
            <li v-for="t in post.tags" :key="t" class="rounded-full bg-tint-soft px-3 py-1 text-[12px] font-medium md:text-[13px]">{{ t }}</li>
          </ul>
          <h1 class="mt-4 text-[22px] leading-[1.65] font-black md:text-[30px] xl:text-[36px]">{{ post.title }}</h1>
          <p class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-ink-muted md:text-[14px]">
            <span v-if="post.author" class="inline-flex items-center gap-2 font-medium text-ink">
              <span class="grid size-8 place-items-center rounded-full bg-primary text-[13px] font-bold text-on-primary">{{ post.author.replace('دکتر ', '').charAt(0) }}</span>
              {{ post.author }}
            </span>
            <span class="inline-flex items-center gap-1.5"><AppIcon name="calendar" :size="16" /> {{ formatDate(post.date) }}</span>
            <span v-if="post.readMinutes" class="inline-flex items-center gap-1.5"><AppIcon name="clock" :size="16" /> {{ formatPrice(post.readMinutes) }} دقیقه مطالعه</span>
          </p>
        </header>

        <div class="mt-7 aspect-[16/9] overflow-hidden rounded-promo bg-tint-soft">
          <img :src="post.cover" :alt="post.title" class="size-full object-cover" />
        </div>

        <p v-if="post.excerpt" class="mt-8 text-[16px] leading-[2.1] font-medium md:text-[18px]">{{ post.excerpt }}</p>
        <ProseText v-if="post.body" :text="post.body" class="prose-article mt-6" />

        <div class="mt-10 flex flex-wrap items-center gap-3 border-t border-dashed border-ink-muted/25 pt-6">
          <p class="me-2 text-[14px] font-bold">اشتراک‌گذاری:</p>
          <a :href="`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}`" target="_blank" rel="noopener noreferrer" class="grid size-10 place-items-center rounded-chip bg-tint-soft transition hover:bg-primary hover:text-on-primary" aria-label="اشتراک در تلگرام">
            <AppIcon name="telegram" :size="20" />
          </a>
          <a :href="`https://wa.me/?text=${encodeURIComponent(`${post.title} ${shareUrl}`)}`" target="_blank" rel="noopener noreferrer" class="grid size-10 place-items-center rounded-chip bg-tint-soft transition hover:bg-primary hover:text-on-primary" aria-label="اشتراک در واتساپ">
            <AppIcon name="whatsapp" :size="20" />
          </a>
          <button type="button" class="inline-flex h-10 items-center gap-2 rounded-chip bg-tint-soft px-4 text-[13px] font-medium transition hover:bg-primary hover:text-on-primary" @click="copyLink">
            <AppIcon :name="copied ? 'check' : 'link'" :size="18" />
            <span aria-live="polite">{{ copied ? 'کپی شد' : 'کپی لینک' }}</span>
          </button>
        </div>
      </article>

      <aside v-if="showSidebar" class="space-y-6 lg:sticky lg:top-6">
        <div class="rounded-card bg-surface p-5 shadow-card md:p-6">
          <p class="text-[16px] font-extrabold">{{ latestTitle }}</p>
          <ul class="mt-4 space-y-4">
            <li v-for="p in latest" :key="p.id">
              <SmartLink :to="href(p.slug)" class="group flex items-center gap-3">
                <span class="size-[72px] shrink-0 overflow-hidden rounded-chip"><img :src="p.cover" alt="" class="size-full object-cover transition-transform duration-300 group-hover:scale-110" /></span>
                <span class="min-w-0">
                  <span class="line-clamp-2 text-[13px] leading-[1.8] font-bold group-hover:text-ink/75">{{ p.title }}</span>
                  <span class="mt-1 block text-[12px] text-ink-muted">{{ formatDayMonth(p.date) }}</span>
                </span>
              </SmartLink>
            </li>
          </ul>
        </div>
        <div class="relative isolate overflow-hidden rounded-card bg-primary p-6 text-on-primary">
          <SwirlRings class="absolute -top-32 -left-40 -z-10 w-[420px] text-white/[0.12]" />
          <SparkleStar :size="16" twinkle class="absolute top-6 left-6 text-white" />
          <RichText as="p" :text="promo.title" class="text-[20px] font-medium" />
          <p class="mt-2 text-[13px] leading-[2] opacity-85">{{ promo.text }}</p>
          <SmartLink :to="promo.href" class="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-[14px] font-bold text-canvas transition hover:opacity-90">
            <AppIcon name="calendar" :size="18" /> {{ promo.label }}
          </SmartLink>
        </div>
      </aside>
    </div>
  </section>
  <section v-else class="page-container py-20 text-center">
    <p class="text-[20px] font-bold">مقاله پیدا نشد</p>
    <SmartLink :to="blogHref" class="mt-4 inline-block text-accent underline">بازگشت به مجله</SmartLink>
  </section>
</template>
