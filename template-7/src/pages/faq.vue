<script setup lang="ts">
import { ref } from 'vue'
import { Plus } from 'lucide-vue-next'
import { fa, faqs, useHead } from '@templates/storefront'
import ZCrumbs from '@/components/ZCrumbs.vue'

useHead({ title: 'پرسش‌ها | زیگ' })
const open = ref<number | null>(null)
</script>

<template>
  <div class="wrap">
    <ZCrumbs :items="[{ label: 'پرسش‌های پرتکرار' }]" />
    <div class="grid gap-10 py-6 lg:grid-cols-12">
      <div class="lg:col-span-4">
        <h1 class="text-5xl font-black leading-tight tracking-tight md:text-6xl">سوالی<br>داری؟</h1>
        <p class="mt-5 text-muted">جواب بیشتر سوال‌ها همین‌جاست. اگر نبود، <RouterLink to="/contact" class="font-bold text-ink underline underline-offset-4">به ما پیام بده</RouterLink>.</p>
      </div>
      <div class="rule border-y border-line lg:col-span-8">
        <div v-for="(f, i) in faqs" :key="f.q">
          <button class="flex w-full items-center gap-6 py-6 text-right" :aria-expanded="open === i" @click="open = open === i ? null : i">
            <span class="text-xs font-black text-muted">{{ fa(String(i + 1).padStart(2, '0')) }}</span>
            <span class="flex-1 text-lg font-black md:text-xl">{{ f.q }}</span>
            <span class="grid size-10 shrink-0 place-items-center rounded-full transition" :class="open === i ? 'rotate-45 bg-lime text-[#121212]' : 'bg-soft'"><Plus class="size-5" /></span>
          </button>
          <p v-show="open === i" class="pb-6 pr-10 text-sm leading-8 text-muted">{{ f.a }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
