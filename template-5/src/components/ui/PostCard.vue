<script setup lang="ts">
import { SmartLink, type Post } from '@templates/core'
import MixedText from './MixedText.vue'

/**
 * Magazine card of the design: a white card with the rounded cover inset, the
 * title, three lines of excerpt and the topic in a grey pill.
 */
defineProps<{ post: Post; href: string; tagHref?: string }>()
</script>

<template>
  <article class="group relative flex h-full flex-col rounded-card bg-surface p-2.5 pb-4 transition-shadow duration-300 hover:shadow-card md:pb-5">
    <div class="overflow-hidden rounded-tile bg-mist">
      <img :src="post.cover" :alt="post.title" loading="lazy" class="aspect-[1.27/1] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
    </div>
    <div class="flex flex-1 flex-col px-2.5 md:px-3">
      <h3 class="mt-3.5 line-clamp-1 text-[13.5px] leading-[1.8] font-black text-heading md:mt-4 md:text-[14px]">
        <SmartLink :to="href" class="transition after:absolute after:inset-0 group-hover:text-primary"><MixedText :text="post.title" /></SmartLink>
      </h3>
      <p v-if="post.excerpt" class="mt-2 line-clamp-3 text-justify text-[11.5px] leading-[2.05] text-ink/70 md:text-[12px]">{{ post.excerpt }}</p>
      <div v-if="post.tags?.length" class="mt-auto pt-3.5">
        <SmartLink
          v-if="tagHref"
          :to="tagHref"
          class="relative z-10 inline-grid h-7 place-items-center rounded-full bg-mist-strong px-4 text-[11px] text-ink/80 transition hover:bg-mint hover:text-badge"
          >{{ post.tags[0] }}</SmartLink
        >
        <span v-else class="inline-grid h-7 place-items-center rounded-full bg-mist-strong px-4 text-[11px] text-ink/80">{{ post.tags[0] }}</span>
      </div>
    </div>
  </article>
</template>
