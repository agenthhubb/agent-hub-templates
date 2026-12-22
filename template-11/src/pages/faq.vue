<script setup lang="ts">
import { computed, ref } from 'vue'
import { ChevronDown, Search } from 'lucide-vue-next'
import { faqs, useHead } from '@templates/storefront'
import Breadcrumbs from '@/components/Breadcrumbs.vue'

useHead({ title: 'سوالات متداول | نوبار' })
const open = ref<number | null>(0)
const q = ref('')
const list = computed(() => faqs.filter((f) => !q.value || (f.q + f.a).includes(q.value)))
</script>

<template>
  <div class="wrap max-w-3xl">
    <Breadcrumbs :items="[{ label: 'سوالات متداول' }]" />
    <h1 class="text-2xl font-black">سوالات متداول</h1>
    <p class="mt-2 text-sm text-muted">جواب سوالتان را پیدا نکردید؟ <RouterLink to="/contact" class="font-bold text-primary">با ما تماس بگیرید</RouterLink>.</p>
    <div class="relative my-5"><Search class="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted" /><input v-model="q" class="input h-12 bg-surface pr-11" placeholder="جستجو در سوالات" aria-label="جستجو در سوالات"></div>
    <div class="space-y-3">
      <div v-for="(f, i) in list" :key="f.q" class="card overflow-hidden">
        <button class="flex w-full items-center justify-between gap-4 p-5 text-right font-bold" :aria-expanded="open === i" @click="open = open === i ? null : i">{{ f.q }}<ChevronDown class="size-5 shrink-0 text-primary transition" :class="open === i && 'rotate-180'" /></button>
        <p v-if="open === i" class="px-5 pb-5 text-sm leading-8 text-muted">{{ f.a }}</p>
      </div>
      <p v-if="!list.length" class="py-8 text-center text-sm text-muted">نتیجه‌ای پیدا نشد.</p>
    </div>
  </div>
</template>
