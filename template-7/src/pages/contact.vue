<script setup lang="ts">
import { ref } from 'vue'
import { ArrowUpLeft } from 'lucide-vue-next'
import { useHead } from '@templates/storefront'
import ZCrumbs from '@/components/ZCrumbs.vue'

useHead({ title: 'تماس | زیگ' })
const topic = ref('سفارش')
const sent = ref(false)
</script>

<template>
  <div class="wrap">
    <ZCrumbs :items="[{ label: 'تماس' }]" />
    <div class="grid gap-14 py-6 lg:grid-cols-2">
      <div>
        <h1 class="text-5xl font-black leading-tight tracking-tight md:text-7xl">بگو،<br>گوش می‌دیم.</h1>
        <div class="mt-12 space-y-6">
          <div v-for="c in [['تلفن', '۰۲۱-۹۱۰۰ ۰۰۰۰'], ['ایمیل', 'hello@zig.example'], ['دفتر', 'تهران، خیابان ولیعصر'], ['ساعت کاری', 'شنبه تا پنجشنبه، ۹ تا ۲۱']]" :key="c[0]" class="flex items-baseline justify-between border-b border-line pb-4">
            <span class="eyebrow">{{ c[0] }}</span><span class="text-lg font-black">{{ c[1] }}</span>
          </div>
        </div>
      </div>
      <form v-if="!sent" class="z-panel space-y-5 p-6 md:p-10" @submit.prevent="sent = true">
        <div>
          <p class="z-label">موضوع</p>
          <div class="flex flex-wrap gap-2"><button v-for="t in ['سفارش', 'مرجوعی', 'همکاری', 'دیگر']" :key="t" type="button" class="z-pill" :class="topic === t && 'z-pill-on'" @click="topic = t">{{ t }}</button></div>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
          <div><label class="z-label" for="n">نام</label><input id="n" class="z-input" required autocomplete="name"></div>
          <div><label class="z-label" for="e">ایمیل یا موبایل</label><input id="e" class="z-input" required dir="ltr"></div>
        </div>
        <div><label class="z-label" for="m">پیام</label><textarea id="m" rows="6" class="z-input" required /></div>
        <button class="z-btn z-btn-ink h-14 w-full">ارسال <ArrowUpLeft class="size-4" /></button>
      </form>
      <div v-else class="grid place-items-center rounded-[2rem] bg-lime p-10 text-center text-[#121212]"><div><p class="text-4xl font-black">رسید ✓</p><p class="mt-3 font-semibold opacity-70">تا ۲۴ ساعت آینده جواب می‌دیم.</p></div></div>
    </div>
  </div>
</template>
