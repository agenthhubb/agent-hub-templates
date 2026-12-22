<script setup lang="ts">
import { ref } from 'vue'
import { fa, faqs, useHead } from '@templates/storefront'
import MCrumbs from '@/components/MCrumbs.vue'

useHead({ title: 'پرسش‌ها — مینو' })
const open = ref<number | null>(0)
</script>

<template>
  <div class="frame">
    <MCrumbs :items="[{ label: 'پرسش‌ها' }]" />
    <h1 class="pb-6 text-5xl font-black md:text-8xl">پرسش‌ها</h1>
    <div class="border-t border-rule">
      <div v-for="(f, i) in faqs" :key="i" class="border-b border-rule">
        <button class="grid w-full grid-cols-[40px_1fr_24px] items-baseline gap-4 py-6 text-right" :aria-expanded="open === i" @click="open = open === i ? null : i">
          <span class="num text-xs text-mute">{{ fa(String(i + 1).padStart(2, '0')) }}</span><span class="text-xl font-black md:text-2xl">{{ f.q }}</span><span class="text-xl">{{ open === i ? '−' : '+' }}</span>
        </button>
        <p v-if="open === i" class="max-w-2xl pb-8 pr-14 leading-8 text-mute">{{ f.a }}</p>
      </div>
    </div>
    <p class="mt-10 text-sm">جوابت نبود؟ <RouterLink to="/contact" class="m-link font-black">بپرس ←</RouterLink></p>
  </div>
</template>
