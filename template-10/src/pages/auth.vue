<script setup lang="ts">
import { fa, useHead, useOtpLogin } from '@templates/storefront'
import MLogo from '@/components/MLogo.vue'

useHead({ title: 'ورود — مینو' })
const o = useOtpLogin('دوست مینو')
const titles = ['شماره موبایل', 'کد تأیید', 'نام شما']
</script>

<template>
  <div class="grid min-h-dvh grid-rows-[auto_1fr]">
    <header class="border-b border-rule"><div class="frame flex h-16 items-center justify-between"><MLogo /><RouterLink to="/" class="m-link text-sm">بستن</RouterLink></div></header>
    <div class="frame grid items-center py-12 lg:grid-cols-2">
      <div class="hidden lg:block"><p class="text-[9rem] font-black leading-none tracking-tighter">سلام<span class="text-accent">.</span></p></div>
      <div class="w-full max-w-md">
        <p class="num label">{{ fa(o.step.value) }} از ۳ — {{ titles[o.step.value - 1] }}</p>
        <div class="mt-3 flex gap-1"><span v-for="i in 3" :key="i" class="h-px flex-1" :class="i <= o.step.value ? 'bg-fg' : 'bg-soft'" /></div>
        <form v-if="o.step.value === 1" class="mt-10" @submit.prevent="o.send()">
          <h1 class="text-3xl font-black">ورود یا عضویت</h1>
          <label class="m-field mt-8"><span>شماره موبایل</span><input v-model="o.phone.value" inputmode="numeric" dir="ltr" class="m-input num text-xl" placeholder="09" autofocus></label>
          <p v-if="o.error.value" class="mt-2 text-xs text-accent">{{ o.error.value }}</p>
          <button class="m-btn m-btn-fill mt-8 w-full">ادامه ←</button>
        </form>
        <div v-else-if="o.step.value === 2" class="mt-10">
          <h1 class="text-3xl font-black">کد را وارد کن</h1>
          <p class="mt-2 text-sm text-mute">به <span class="num text-fg" dir="ltr">{{ o.phone.value }}</span> فرستادیم. <button class="m-link text-fg" @click="o.step.value = 1">تغییر</button></p>
          <label class="m-field mt-8"><span>کد ۵ رقمی (نسخه نمایشی: هر عددی)</span><input v-model="o.code.value" inputmode="numeric" dir="ltr" maxlength="5" class="m-input num text-center text-3xl tracking-[1em]" autofocus></label>
          <button class="m-link mt-6 text-sm disabled:text-mute" :disabled="o.seconds.value > 0" @click="o.send()">{{ o.seconds.value ? `ارسال دوباره (${fa(o.seconds.value)})` : 'ارسال دوباره' }}</button>
        </div>
        <form v-else class="mt-10" @submit.prevent="o.finish()">
          <h1 class="text-3xl font-black">چه صدایت کنیم؟</h1>
          <label class="m-field mt-8"><span>نام و نام خانوادگی</span><input v-model="o.name.value" class="m-input text-xl" autofocus></label>
          <button class="m-btn m-btn-fill mt-8 w-full">ورود ←</button>
        </form>
      </div>
    </div>
  </div>
</template>
