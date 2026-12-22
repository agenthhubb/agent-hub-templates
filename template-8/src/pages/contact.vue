<script setup lang="ts">
import { ref } from 'vue'
import { Phone, Mail, MapPin, Clock } from 'lucide-vue-next'
import { useHead } from '@templates/storefront'
import PCrumbs from '@/components/PCrumbs.vue'

useHead({ title: 'تماس با پرتو' })
const sent = ref(false)
</script>

<template>
  <div class="box">
    <PCrumbs :items="[{ label: 'تماس با ما' }]" />
    <div class="grid gap-5 lg:grid-cols-5">
      <div class="space-y-3 lg:col-span-2">
        <h1 class="text-3xl font-black">بیا حرف بزنیم 💬</h1>
        <p class="pb-2 text-muted">سوال، پیشنهاد یا مشکلی داری؟ همه روزه پاسخگوییم.</p>
        <div v-for="c in [[Phone, 'تلفن', '۰۲۱-۹۱۰۰۰۰۰۰'], [Mail, 'ایمیل', 'hello@porto.example'], [MapPin, 'دفتر مرکزی', 'تهران، خیابان ولیعصر، برج نمونه'], [Clock, 'ساعت پاسخگویی', 'همه روزه ۸ تا ۲۴']]" :key="String(c[1])" class="tile flex items-center gap-4 p-4">
          <span class="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-primary to-primary-2 text-white"><component :is="c[0]" class="size-5" /></span>
          <div><p class="text-xs text-muted">{{ c[1] }}</p><p class="font-bold">{{ c[2] }}</p></div>
        </div>
      </div>
      <div class="tile p-6 lg:col-span-3 md:p-8">
        <div v-if="sent" class="grid h-full place-items-center py-16 text-center"><div><p class="text-6xl">💌</p><p class="mt-4 text-xl font-black">پیامت رسید!</p><p class="mt-2 text-muted">ظرف ۲۴ ساعت پاسخ می‌دهیم.</p></div></div>
        <form v-else class="space-y-4" @submit.prevent="sent = true">
          <div class="grid gap-4 md:grid-cols-2">
            <div><label class="p-label" for="cn">نام</label><input id="cn" required class="p-input"></div>
            <div><label class="p-label" for="cp">موبایل یا ایمیل</label><input id="cp" required class="p-input" dir="ltr"></div>
          </div>
          <div><label class="p-label" for="cs">موضوع</label><select id="cs" class="p-input"><option>پیگیری سفارش</option><option>مرجوعی</option><option>پیشنهاد</option><option>سایر</option></select></div>
          <div><label class="p-label" for="cm">پیام</label><textarea id="cm" required rows="6" class="p-input" /></div>
          <button class="p-btn p-btn-main">ارسال پیام</button>
        </form>
      </div>
    </div>
  </div>
</template>
