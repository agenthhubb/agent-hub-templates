<script setup lang="ts">
import { ref } from 'vue'
import { Plus } from 'lucide-vue-next'
import { faqs, useHead } from '@templates/storefront'
import PCrumbs from '@/components/PCrumbs.vue'

useHead({ title: 'سوالات متداول | پرتو' })
const open = ref<number | null>(0)
</script>

<template>
  <div class="box">
    <div class="mx-auto max-w-3xl">
      <PCrumbs :items="[{ label: 'سوالات متداول' }]" />
      <h1 class="text-center text-3xl font-black">سوالی داری؟ 🤔</h1>
      <p class="mt-2 text-center text-muted">جواب پرتکرارترین سوال‌ها اینجاست.</p>
      <div class="mt-8 space-y-3">
        <div v-for="(f, i) in faqs" :key="i" class="tile overflow-hidden">
          <button class="flex w-full items-center justify-between gap-4 p-5 text-right font-bold" :aria-expanded="open === i" @click="open = open === i ? null : i">
            {{ f.q }}<span class="grid size-8 shrink-0 place-items-center rounded-full bg-primary/10 text-primary transition" :class="open === i && 'rotate-45 bg-gradient-to-br from-primary to-primary-2 text-white'"><Plus class="size-4" /></span>
          </button>
          <div class="grid transition-all duration-300" :class="open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"><div class="overflow-hidden"><p class="px-5 pb-5 leading-8 text-muted">{{ f.a }}</p></div></div>
        </div>
      </div>
      <div class="tile mt-8 flex flex-wrap items-center justify-between gap-4 p-6"><p class="font-bold">جوابت را پیدا نکردی؟</p><RouterLink to="/contact" class="p-btn p-btn-main">تماس با پشتیبانی</RouterLink></div>
    </div>
  </div>
</template>
