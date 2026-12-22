<script setup lang="ts">
import { ArrowRight, Smartphone, KeyRound, UserRound } from 'lucide-vue-next'
import { fa, useHead, useOtpLogin } from '@templates/storefront'
import PLogo from '@/components/PLogo.vue'

useHead({ title: 'ورود | پرتو' })
const o = useOtpLogin('کاربر پرتو')
</script>

<template>
  <div class="relative grid min-h-dvh place-items-center overflow-hidden p-4">
    <div class="pointer-events-none absolute -right-32 top-0 size-[30rem] rounded-full bg-primary/30 blur-3xl" />
    <div class="pointer-events-none absolute -bottom-32 -left-20 size-[28rem] rounded-full bg-peach/40 blur-3xl" />
    <div class="glass relative w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl">
      <div class="mb-8 flex items-center justify-between"><PLogo /><RouterLink to="/" class="p-round" aria-label="بازگشت"><ArrowRight class="size-5" /></RouterLink></div>
      <div class="mb-6 flex gap-1.5"><span v-for="i in 3" :key="i" class="h-1.5 flex-1 rounded-full transition" :class="i <= o.step.value ? 'bg-gradient-to-l from-primary to-peach' : 'bg-primary/10'" /></div>
      <Transition name="zoom" mode="out-in">
        <form v-if="o.step.value === 1" key="1" @submit.prevent="o.send()">
          <span class="grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary"><Smartphone class="size-7" /></span>
          <h1 class="mt-5 text-2xl font-black">سلام! 👋</h1>
          <p class="mt-2 text-sm text-muted">برای ورود یا ثبت‌نام شماره موبایلت را وارد کن.</p>
          <input v-model="o.phone.value" inputmode="numeric" dir="ltr" class="p-input mt-6 h-14 text-center text-lg tracking-widest" placeholder="09xxxxxxxxx" aria-label="شماره موبایل" autofocus>
          <p v-if="o.error.value" class="mt-2 text-xs text-rose-500">{{ o.error.value }}</p>
          <button class="p-btn p-btn-main mt-5 h-13 w-full">دریافت کد</button>
          <p class="mt-4 text-center text-[11px] leading-5 text-muted">ورود به معنای پذیرش قوانین پرتو است.</p>
        </form>
        <div v-else-if="o.step.value === 2" key="2">
          <span class="grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary"><KeyRound class="size-7" /></span>
          <h1 class="mt-5 text-2xl font-black">کد تأیید</h1>
          <p class="mt-2 text-sm text-muted">کد ۵ رقمی ارسال‌شده به <b dir="ltr">{{ o.phone.value }}</b> را وارد کن. <button class="text-primary" @click="o.step.value = 1">ویرایش</button></p>
          <input v-model="o.code.value" inputmode="numeric" dir="ltr" maxlength="5" class="p-input mt-6 h-14 text-center font-mono text-2xl tracking-[.6em]" placeholder="•••••" aria-label="کد تأیید" autofocus>
          <p class="mt-3 text-center text-xs text-muted">نسخه نمایشی: هر کد ۵ رقمی پذیرفته می‌شود.</p>
          <button class="mt-4 w-full text-sm font-bold text-primary disabled:text-muted" :disabled="o.seconds.value > 0" @click="o.send()">{{ o.seconds.value ? `ارسال دوباره تا ${fa(o.seconds.value)} ثانیه` : 'ارسال دوباره کد' }}</button>
        </div>
        <form v-else key="3" @submit.prevent="o.finish()">
          <span class="grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary"><UserRound class="size-7" /></span>
          <h1 class="mt-5 text-2xl font-black">اسمت چیه؟</h1>
          <p class="mt-2 text-sm text-muted">برای ارسال سفارش‌ها به نام و نام خانوادگی نیاز داریم.</p>
          <input v-model="o.name.value" class="p-input mt-6 h-14" placeholder="نام و نام خانوادگی" aria-label="نام" autofocus>
          <button class="p-btn p-btn-main mt-5 h-13 w-full">ورود به پرتو</button>
        </form>
      </Transition>
    </div>
  </div>
</template>
