<script setup lang="ts">
import { formatDate, formatPrice, SmartLink, useCatalog } from '@templates/core'
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PostCard from '@/components/ui/PostCard.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import TailButton from '@/components/ui/TailButton.vue'
import type { PostGridProps } from '.'

const props = defineProps<PostGridProps>()
const catalog = useCatalog()
const route = useRoute()
const router = useRouter()

const sorted = computed(() => [...catalog.value.posts].sort((a, b) => b.date.localeCompare(a.date)))
const tags = computed(() => [...new Set(sorted.value.flatMap((p) => p.tags ?? []))])

/* the tag filter lives in ?tag= so header and card links can open it */
const tag = computed(() => {
  const q = route.query.tag
  const t = typeof q === 'string' ? q : null
  return t && tags.value.includes(t) ? t : null
})
function pick(t: string | null) {
  const others = { ...route.query }
  delete others.tag
  router.replace({ query: t ? { ...others, tag: t } : others })
}

const visible = ref(props.pageSize)
watch(tag, () => (visible.value = props.pageSize))

const filtered = computed(() => (tag.value ? sorted.value.filter((p) => p.tags?.includes(tag.value!)) : sorted.value))
const featured = computed(() => (props.featureFirst && !tag.value ? filtered.value[0] : undefined))
const rest = computed(() => (featured.value ? filtered.value.slice(1) : filtered.value))
const base = computed(() => props.basePath.replace(/\/$/, ''))
const href = (slug: string) => `${base.value}/${slug}`
const tagHref = (t?: string) => (t ? `${base.value}?tag=${encodeURIComponent(t)}` : undefined)
</script>

<template>
  <section class="page-container">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <SectionTitle :title="title" size="md" />
      <div v-if="showTags && tags.length" class="scrollbar-none -mx-1 flex max-w-full gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label="برچسب‌ها">
        <button
          v-for="t in [null, ...tags]"
          :key="t ?? 'all'"
          type="button"
          class="h-10 shrink-0 rounded-full px-4 text-[13px] font-semibold transition md:px-5 md:text-[14px]"
          :class="tag === t ? 'bg-primary text-on-primary shadow-glow' : 'bg-mint text-badge hover:bg-mint-deep'"
          :aria-pressed="tag === t"
          @click="pick(t)"
        >
          {{ t ?? 'همه' }}
        </button>
      </div>
    </div>

    <!-- featured -->
    <SmartLink v-if="featured" :to="href(featured.slug)" class="group mt-8 grid overflow-hidden rounded-panel bg-mist p-3 ring-1 ring-line md:mt-10 md:grid-cols-[1.15fr_1fr] md:items-center md:gap-8 md:p-4">
      <div class="aspect-[16/10] overflow-hidden rounded-card bg-surface">
        <img :src="featured.cover" :alt="featured.title" class="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div class="px-2 pt-5 pb-3 md:px-2 md:py-4 xl:pe-8">
        <p class="flex flex-wrap items-center gap-2 text-[12px] text-ink-muted md:text-[13px]">
          <span class="rounded-full bg-mint px-3 py-1 font-bold text-badge">تازه‌ترین</span>
          <span>{{ formatDate(featured.date) }}</span>
          <span v-if="featured.readMinutes">· {{ formatPrice(featured.readMinutes) }} دقیقه مطالعه</span>
        </p>
        <h3 class="mt-4 text-[19px] leading-[1.7] font-black text-heading md:text-[22px] xl:text-[26px]">{{ featured.title }}</h3>
        <p v-if="featured.excerpt" class="mt-3 line-clamp-3 text-[13.5px] leading-[2] text-ink/70 md:text-[15px]">{{ featured.excerpt }}</p>
        <span class="tail-button mt-6 h-10 text-[13px] md:text-[14px]" aria-hidden="true">
          <span class="tail-button__face px-6 md:px-8">ادامهٔ مطلب</span>
          <svg class="tail-button__arrow" width="7" height="10" viewBox="0 0 7 10"><path d="M6 1v8L1.2 5.6a.8.8 0 0 1 0-1.2Z" fill="currentColor" /></svg>
        </span>
      </div>
    </SmartLink>

    <TransitionGroup tag="ul" class="mt-8 grid gap-5 sm:grid-cols-2 md:mt-10 md:gap-6 lg:grid-cols-3 xl:gap-8" enter-active-class="transition duration-300" enter-from-class="opacity-0 translate-y-3">
      <li v-for="post in rest.slice(0, visible)" :key="post.id">
        <PostCard :post="post" :href="href(post.slug)" :tag-href="tagHref(post.tags?.[0])" />
      </li>
    </TransitionGroup>
    <p v-if="!filtered.length" class="mt-10 text-center text-ink-muted">مقاله‌ای با این برچسب پیدا نشد.</p>

    <div v-if="rest.length > visible" class="mt-10 text-center">
      <TailButton :label="loadMoreLabel" size="lg" @click="visible += pageSize" />
    </div>
  </section>
</template>
