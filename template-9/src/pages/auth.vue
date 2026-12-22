<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { photo, products, useHead, useOtpLogin } from '@templates/storefront'
import VLogo from '@/components/VLogo.vue'

useHead({ title: 'ورود | ولت' })
const o = useOtpLogin('کاربر ولت')
</script>

<template>
  <div class="grid min-h-dvh lg:grid-cols-2">
    <div class="relative hidden overflow-hidden border-l border-edge bg-[#05070c] lg:block">
      <img :src="photo('laptopDark', 1400)" alt="" class="absolute inset-0 size-full object-cover opacity-40">
      <div class="absolute inset-0 bg-gradient-to-t from-[#05070c] via-[#05070c]/60 to-transparent" />
      <div class="relative flex h-full flex-col justify-end p-12 text-white">
        <p class="kicker text-cyan">// welcome.back</p>
        <p class="mt-3 max-w-md text-4xl font-black leading-tight">مشخصات را بخوان.<br>هوشمندانه بخر.</p>
        <p class="mono mt-6 text-xs text-white/50">{{ products.length * 250 }}+ SKUs · 8 BRANDS · 24H DELIVERY</p>
      </div>
    </div>
    <div class="grid place-items-center p-6">
      <div class="w-full max-w-sm">
        <div class="mb-10 flex items-center justify-between"><VLogo /><RouterLink to="/" class="v-ico" aria-label="بازگشت"><ArrowRight class="size-4" /></RouterLink></div>
        <p class="kicker">// auth.step({{ o.step.value }}/3)</p>
        <form v-if="o.step.value === 1" class="mt-3" @submit.prevent="o.send()">
          <h1 class="text-2xl font-black">ورود یا ثبت‌نام</h1>
          <p class="mt-2 text-sm text-dim">شماره موبایل خود را وارد کنید.</p>
          <label class="v-label mt-6" for="ph">شماره موبایل</label>
          <input id="ph" v-model="o.phone.value" inputmode="numeric" dir="ltr" class="v-input mono h-12 text-lg" placeholder="09xx xxx xxxx" autofocus>
          <p v-if="o.error.value" class="mono mt-2 text-[11px] text-hot">&gt; {{ o.error.value }}</p>
          <button class="v-btn v-btn-volt mt-5 h-12 w-full">ارسال کد تأیید</button>
        </form>
        <div v-else-if="o.step.value === 2" class="mt-3">
          <h1 class="text-2xl font-black">کد تأیید</h1>
          <p class="mt-2 text-sm text-dim">کد ارسال‌شده به <span class="mono text-ink">{{ o.phone.value }}</span> <button class="text-volt" @click="o.step.value = 1">ویرایش</button></p>
          <input v-model="o.code.value" inputmode="numeric" dir="ltr" maxlength="5" class="v-input mono mt-6 h-14 text-center text-2xl tracking-[.8em]" placeholder="_____" aria-label="کد" autofocus>
          <p class="mono mt-3 text-[11px] text-dim">&gt; demo: any 5 digits</p>
          <button class="mono mt-4 text-xs text-volt disabled:text-dim" :disabled="o.seconds.value > 0" @click="o.send()">{{ o.seconds.value ? `RESEND IN ${o.seconds.value}s` : 'RESEND CODE' }}</button>
        </div>
        <form v-else class="mt-3" @submit.prevent="o.finish()">
          <h1 class="text-2xl font-black">تکمیل پروفایل</h1>
          <label class="v-label mt-6" for="nm">نام و نام خانوادگی</label>
          <input id="nm" v-model="o.name.value" class="v-input h-12" autofocus>
          <button class="v-btn v-btn-volt mt-5 h-12 w-full">ورود به حساب</button>
        </form>
      </div>
    </div>
  </div>
</template>
