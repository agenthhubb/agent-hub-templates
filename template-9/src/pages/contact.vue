<script setup lang="ts">
import { ref } from 'vue'
import { useHead } from '@templates/storefront'
import VCrumbs from '@/components/VCrumbs.vue'

useHead({ title: 'تماس | ولت' })
const sent = ref(false)
const ticket = ref('')
function send() {
  ticket.value = `TCK-${Math.floor(1000 + Math.random() * 8999)}`
  sent.value = true
}
</script>

<template>
  <div class="shell">
    <VCrumbs :items="[{ label: 'contact' }]" />
    <div class="grid gap-4 lg:grid-cols-3">
      <div class="space-y-2">
        <p class="kicker">// support.channels</p>
        <h1 class="mb-4 mt-1 text-3xl font-black">پشتیبانی فنی</h1>
        <div v-for="c in [['TEL', '۰۲۱-۹۱۰۰۰۰۰۰'], ['MAIL', 'support@volt.example'], ['ADDR', 'تهران، خیابان ولیعصر، مرکز فناوری'], ['HOURS', 'همه روزه ۹ تا ۲۲']]" :key="c[0]" class="panel flex items-center gap-4 p-4"><span class="mono w-12 text-[10px] text-volt">{{ c[0] }}</span><span class="text-sm font-semibold">{{ c[1] }}</span></div>
      </div>
      <div class="panel p-6 lg:col-span-2">
        <div v-if="sent" class="py-12 text-center"><p class="mono text-5xl font-extrabold text-ok">✓</p><p class="mt-4 text-xl font-black">تیکت ثبت شد</p><p class="mono mt-2 text-sm text-dim">ID: {{ ticket }}</p></div>
        <form v-else class="grid gap-4 md:grid-cols-2" @submit.prevent="send">
          <div><label class="v-label" for="n">نام</label><input id="n" required class="v-input"></div>
          <div><label class="v-label" for="e">ایمیل یا موبایل</label><input id="e" required dir="ltr" class="v-input"></div>
          <div><label class="v-label" for="t">نوع درخواست</label><select id="t" class="v-input"><option>پشتیبانی فنی</option><option>پیگیری سفارش</option><option>گارانتی</option><option>همکاری</option></select></div>
          <div><label class="v-label" for="o">شماره سفارش (اختیاری)</label><input id="o" dir="ltr" class="v-input mono" placeholder="VT-00000"></div>
          <div class="md:col-span-2"><label class="v-label" for="m">شرح</label><textarea id="m" required rows="6" class="v-input" /></div>
          <button class="v-btn v-btn-volt md:w-fit">ثبت تیکت</button>
        </form>
      </div>
    </div>
  </div>
</template>
