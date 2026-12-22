<script setup lang="ts">
import { Smartphone, ChevronRight, ShieldCheck } from 'lucide-vue-next'
import { fa, photo, useHead, useOtpLogin } from '@templates/storefront'
import Logo from '@/components/Logo.vue'

useHead({ title: 'ورود یا ثبت‌نام | نوبار' })
const { step, phone, code, name, error, seconds, send, finish } = useOtpLogin('کاربر نوبار')
</script>

<template>
  <div class="grid min-h-dvh lg:grid-cols-2">
    <div class="flex flex-col items-center justify-center p-6">
      <div class="w-full max-w-sm">
        <div class="mb-8 flex justify-center"><Logo /></div>
        <div class="card p-6">
          <template v-if="step === 1">
            <h1 class="text-xl font-black">ورود | ثبت‌نام</h1>
            <p class="mt-2 text-sm text-muted">سلام! لطفاً شماره موبایل خود را وارد کنید.</p>
            <form class="mt-6" @submit.prevent="send">
              <div class="relative"><Smartphone class="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" /><input v-model="phone" class="input h-12 pr-10 text-left tracking-widest" dir="ltr" inputmode="tel" placeholder="09xxxxxxxxx" aria-label="شماره موبایل" autofocus></div>
              <p v-if="error" class="mt-2 text-xs font-bold text-hot">{{ error }}</p>
              <button class="btn btn-primary mt-5 h-12 w-full">دریافت کد تأیید</button>
            </form>
          </template>
          <template v-else-if="step === 2">
            <button class="mb-3 flex items-center gap-1 text-xs font-bold text-muted" @click="step = 1"><ChevronRight class="size-4" />ویرایش شماره</button>
            <h1 class="text-xl font-black">کد تأیید را وارد کنید</h1>
            <p class="mt-2 text-sm text-muted">کد ۵ رقمی به <b dir="ltr">{{ phone }}</b> ارسال شد. (نسخه نمایشی: هر ۵ رقمی قبول است)</p>
            <input v-model="code" class="input mt-6 h-14 text-center text-2xl font-black tracking-[.6em]" dir="ltr" inputmode="numeric" maxlength="5" placeholder="-----" aria-label="کد تأیید" autofocus>
            <p class="mt-4 text-center text-xs text-muted"><template v-if="seconds">ارسال مجدد کد تا {{ fa(seconds) }} ثانیه دیگر</template><button v-else class="font-bold text-primary" @click="send">ارسال مجدد کد</button></p>
          </template>
          <template v-else>
            <h1 class="text-xl font-black">خوش آمدید!</h1>
            <p class="mt-2 text-sm text-muted">برای تکمیل حساب نام خود را وارد کنید.</p>
            <form class="mt-6" @submit.prevent="finish"><label class="label" for="nm">نام و نام خانوادگی</label><input id="nm" v-model="name" class="input h-12" placeholder="اختیاری"><button class="btn btn-primary mt-5 h-12 w-full">ورود به نوبار</button></form>
          </template>
        </div>
        <p class="mt-5 flex items-center justify-center gap-1.5 text-[11px] text-muted"><ShieldCheck class="size-3.5 text-primary" />ورود شما به معنای پذیرش شرایط نوبار است</p>
      </div>
    </div>
    <div class="sale-band relative hidden overflow-hidden lg:block">
      <img :src="photo('headphoneYellow', 1200)" alt="" class="absolute inset-0 size-full object-cover opacity-30 mix-blend-luminosity">
      <div class="absolute inset-x-12 bottom-14 text-white"><p class="text-4xl font-black leading-[1.5]">هر روز یک خرید<br>تازه و مطمئن</p><p class="mt-3 text-white/75">ارسال سریع، ضمانت اصالت و پشتیبانی همه روزه.</p></div>
    </div>
  </div>
</template>
