<script setup lang="ts">
import { ref } from 'vue'
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-vue-next'
import { useHead } from '@templates/storefront'
import Breadcrumbs from '@/components/Breadcrumbs.vue'

useHead({ title: 'تماس با نوبار' })
const sent = ref(false)
</script>

<template>
  <div class="wrap">
    <Breadcrumbs :items="[{ label: 'تماس با ما' }]" />
    <h1 class="mb-5 text-2xl font-black">تماس با ما</h1>
    <div class="grid gap-5 lg:grid-cols-[1fr_380px]">
      <form class="card p-5 md:p-6" @submit.prevent="sent = true">
        <template v-if="!sent">
          <div class="grid gap-4 md:grid-cols-2">
            <div><label class="label" for="c1">نام</label><input id="c1" required class="input"></div>
            <div><label class="label" for="c2">موبایل یا ایمیل</label><input id="c2" required class="input"></div>
            <div class="md:col-span-2"><label class="label" for="c3">موضوع</label><select id="c3" class="input"><option>پیگیری سفارش</option><option>مرجوعی کالا</option><option>همکاری</option><option>سایر</option></select></div>
            <div class="md:col-span-2"><label class="label" for="c4">پیام</label><textarea id="c4" required rows="6" class="input" /></div>
          </div>
          <button class="btn btn-primary mt-5"><Send class="size-4" />ارسال پیام</button>
        </template>
        <div v-else class="py-12 text-center"><p class="text-xl font-black text-primary">پیام شما رسید!</p><p class="mt-2 text-sm text-muted">کارشناسان ما تا ۲۴ ساعت آینده پاسخ می‌دهند.</p></div>
      </form>
      <aside class="space-y-3">
        <div v-for="c in [[Phone, 'تلفن پشتیبانی', '۰۲۱-۹۱۰۰۰۰۰۰'], [Mail, 'ایمیل', 'support@nobar.example'], [MapPin, 'دفتر مرکزی', 'تهران، خیابان ولیعصر، پلاک ۱۰'], [Clock, 'ساعات پاسخگویی', 'همه روزه ۹ تا ۲۴']] as const" :key="c[1]" class="card flex items-center gap-4 p-4"><span class="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary-soft text-primary"><component :is="c[0]" class="size-5" /></span><div><p class="text-xs text-muted">{{ c[1] }}</p><p class="mt-0.5 font-bold">{{ c[2] }}</p></div></div>
      </aside>
    </div>
  </div>
</template>
