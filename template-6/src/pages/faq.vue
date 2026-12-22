<script setup lang="ts">
import { ref } from 'vue'
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-vue-next'
import { faqs, useHead } from '@templates/storefront'
import Breadcrumbs from '@/components/Breadcrumbs.vue'

useHead({ title: 'سوالات متداول | تکانو' })
const open = ref<number | null>(0)
</script>

<template>
  <div class="container-x max-w-3xl">
    <Breadcrumbs :items="[{ label: 'سوالات متداول' }]" />
    <div class="text-center">
      <span class="mx-auto grid size-16 place-items-center rounded-3xl bg-brand-50 text-brand-500 dark:bg-brand-500/10"><HelpCircle class="size-8" /></span>
      <h1 class="mt-5 text-3xl font-black">سوالات متداول</h1>
      <p class="mt-2 text-muted">پاسخ رایج‌ترین پرسش‌های مشتریان</p>
    </div>
    <div class="mt-10 space-y-3">
      <div v-for="(f, i) in faqs" :key="f.q" class="card overflow-hidden">
        <button class="flex w-full items-center justify-between gap-4 p-5 text-right font-bold" :aria-expanded="open === i" @click="open = open === i ? null : i">
          {{ f.q }} <ChevronDown class="size-5 shrink-0 transition" :class="open === i && 'rotate-180 text-brand-500'" />
        </button>
        <div v-show="open === i" class="px-5 pb-5 text-sm leading-7 text-muted">{{ f.a }}</div>
      </div>
    </div>
    <div class="card mt-10 flex flex-col items-center gap-4 p-8 text-center md:flex-row md:text-right">
      <MessageCircle class="size-10 text-brand-500" />
      <div class="flex-1"><p class="font-extrabold">پاسخ سوالتان را پیدا نکردید؟</p><p class="text-sm text-muted">کارشناسان ما آماده پاسخ‌گویی هستند.</p></div>
      <RouterLink to="/contact" class="btn btn-primary">تماس با پشتیبانی</RouterLink>
    </div>
  </div>
</template>
