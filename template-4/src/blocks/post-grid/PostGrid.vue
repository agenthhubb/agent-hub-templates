<script setup lang="ts">
import { formatDate, formatPrice, SmartLink, useCatalog } from '@templates/core'
import { computed, ref, watch } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import PostCard from '@/components/ui/PostCard.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import type { PostGridProps } from '.'

const props = defineProps<PostGridProps>()
const catalog = useCatalog()

const tag = ref<string | null>(null)
const visible = ref(props.pageSize)
watch(tag, () => (visible.value = props.pageSize))

const sorted = computed(() => [...catalog.value.posts].sort((a, b) => b.date.localeCompare(a.date)))
const tags = computed(() => [...new Set(sorted.value.flatMap((p) => p.tags ?? []))])
const filtered = computed(() => (tag.value ? sorted.value.filter((p) => p.tags?.includes(tag.value!)) : sorted.value))
const featured = computed(() => (props.featureFirst && !tag.value ? filtered.value[0] : undefined))
const rest = computed(() => (featured.value ? filtered.value.slice(1) : filtered.value))
const href = (slug: string) => `${props.basePath.replace(/\/$/, '')}/${slug}`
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
          class="h-10 shrink-0 rounded-control px-4 text-[13px] font-medium transition md:text-[14px]"
          :class="tag === t ? 'bg-primary font-bold text-on-primary' : 'bg-mist text-ink-muted hover:text-ink'"
          :aria-pressed="tag === t"
          @click="tag = t"
        >
          {{ t ?? 'همه' }}
        </button>
      </div>
    </div>

    <!-- featured -->
    <SmartLink v-if="featured" :to="href(featured.slug)" class="group mt-8 grid overflow-hidden rounded-panel bg-surface p-3 shadow-soft ring-1 ring-line/60 md:mt-10 md:grid-cols-[1.15fr_1fr] md:items-center md:gap-8 md:p-4">
      <div class="aspect-[16/10] overflow-hidden rounded-[20px]">
        <img :src="featured.cover" :alt="featured.title" class="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div class="px-2 pt-5 pb-3 md:px-2 md:py-4 xl:pe-8">
        <p class="flex flex-wrap items-center gap-2 text-[12px] text-ink-muted md:text-[13px]">
          <span class="rounded-full bg-primary px-3 py-1 font-bold text-on-primary">تازه‌ترین</span>
          <span>{{ formatDate(featured.date) }}</span>
          <span v-if="featured.readMinutes">· {{ formatPrice(featured.readMinutes) }} دقیقه مطالعه</span>
        </p>
        <h3 class="mt-4 text-[19px] leading-[1.7] font-black md:text-[22px] xl:text-[26px]">{{ featured.title }}</h3>
        <p v-if="featured.excerpt" class="mt-3 line-clamp-3 text-[14px] leading-[2] text-ink-muted md:text-[15px]">{{ featured.excerpt }}</p>
        <span class="mt-6 inline-flex h-10 items-center gap-2 rounded-chip bg-primary px-5 text-[13px] font-medium text-on-primary">
          ادامهٔ مطلب <AppIcon name="arrow-left" :size="18" class="transition-transform group-hover:-translate-x-1" />
        </span>
      </div>
    </SmartLink>

    <TransitionGroup tag="ul" class="mt-8 grid gap-5 sm:grid-cols-2 md:mt-10 md:gap-6 lg:grid-cols-3 xl:gap-[34px]" enter-active-class="transition duration-300" enter-from-class="opacity-0 translate-y-3">
      <li v-for="post in rest.slice(0, visible)" :key="post.id">
        <PostCard :post="post" :href="href(post.slug)" />
      </li>
    </TransitionGroup>
    <p v-if="!filtered.length" class="mt-10 text-center text-ink-muted">نوشته‌ای با این برچسب پیدا نشد.</p>

    <div v-if="rest.length > visible" class="mt-10 text-center">
      <button type="button" class="h-12 rounded-control bg-primary px-8 text-[14px] font-bold text-on-primary transition hover:brightness-95" @click="visible += pageSize">
        {{ loadMoreLabel }}
      </button>
    </div>
  </section>
</template>
