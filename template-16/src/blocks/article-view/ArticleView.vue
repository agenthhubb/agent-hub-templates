<script setup lang="ts">
import { formatDate, ProseText, toFaDigits, useCatalog, useCurrentPost, useDocumentTitle } from '@templates/core'
import { computed, ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import BreadCrumb from '@/components/ui/BreadCrumb.vue'
import BtnLink from '@/components/ui/BtnLink.vue'
import PhotoBox from '@/components/ui/PhotoBox.vue'
import type { ArticleViewProps } from '.'

defineProps<ArticleViewProps>()
const catalog = useCatalog()
const post = useCurrentPost()
useDocumentTitle(() => post.value?.title ?? 'مقاله پیدا نشد')
const related = computed(() => {
  const mine = post.value
  if (!mine) return []
  const shared = (tags?: string[]) => tags?.filter((t) => mine.tags?.includes(t)).length ?? 0
  return catalog.value.posts.filter((p) => p.id !== mine.id).sort((a, b) => shared(b.tags) - shared(a.tags)).slice(0, 4)
})
const copied = ref(false)
async function copy() {
  try {
    await navigator.clipboard.writeText(window.location.href)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {
    // clipboard is blocked on plain http: the address bar still has the link
  }
}
</script>

<template>
  <section class="inner">
    <div v-if="post" class="grid gap-x-12 gap-y-12 lg:grid-cols-[1fr_19rem]">
      <article class="min-w-0">
        <BreadCrumb :items="[{ label: 'خانه', href: '/' }, { label: 'مجله', href: '/mag' }, { label: post.tags?.[0] ?? 'مقاله' }]" />
        <h1 class="mt-3 text-balance text-[1.65rem] leading-[1.6] font-black md:text-[2.1rem]">{{ post.title }}</h1>
        <p class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-muted"><b class="text-ink">{{ post.author }}</b><time :datetime="post.date">{{ formatDate(post.date) }}</time><span class="flex items-center gap-1.5"><AppIcon name="clock" :size="16" />{{ toFaDigits(post.readMinutes ?? 5) }} دقیقه</span></p>
        <PhotoBox :src="post.cover" eager class="mt-6 aspect-[16/9] rounded-box" />
        <p class="mt-8 text-lg leading-9 font-bold">{{ post.excerpt }}</p>
        <ProseText :text="post.body ?? ''" class="prose-fa mt-6" />
        <button type="button" class="mt-10 inline-flex h-11 items-center gap-2 rounded-btn border border-line px-4 text-sm font-bold hover:border-primary" @click="copy"><AppIcon :name="copied ? 'check' : 'file'" :size="18" class="text-gold-ink" /><span role="status">{{ copied ? 'کپی شد' : copyLabel }}</span></button>
      </article>
      <aside class="self-start lg:sticky lg:top-[calc(var(--header-h)+1.25rem)]"><div class="rounded-box border border-line-soft p-5"><p class="mb-4 font-extrabold">{{ relatedTitle }}</p><ul class="grid gap-4"><li v-for="p in related" :key="p.id"><RouterLink :to="`/mag/${p.slug}`" class="group flex items-center gap-3"><PhotoBox :src="p.cover" class="size-16 shrink-0 rounded-btn" /><span class="line-clamp-2 text-sm leading-6 font-bold group-hover:text-gold-ink">{{ p.title }}</span></RouterLink></li></ul></div></aside>
    </div>
    <div v-else class="py-24 text-center"><h1 class="text-2xl font-black">این مقاله را نداریم</h1><p class="mt-3 mb-6 text-ink-muted">شاید نامش عوض شده باشد. از فهرست مجله پیدایش کنید.</p><BtnLink to="/mag" label="رفتن به مجله" /></div>
  </section>
</template>
