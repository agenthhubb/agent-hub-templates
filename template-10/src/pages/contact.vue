<script setup lang="ts">
import { ref } from 'vue'
import { useHead } from '@templates/storefront'
import MCrumbs from '@/components/MCrumbs.vue'

useHead({ title: 'تماس — مینو' })
const sent = ref(false)
</script>

<template>
  <div class="frame">
    <MCrumbs :items="[{ label: 'تماس' }]" />
    <h1 class="border-b border-rule pb-6 text-5xl font-black md:text-8xl">سلام کن.</h1>
    <div class="grid gap-12 py-12 lg:grid-cols-12">
      <dl class="space-y-8 text-sm lg:col-span-4">
        <div><dt class="label">تلفن</dt><dd class="num mt-2 text-2xl font-black">۰۲۱-۹۱۰۰۰۰۰۰</dd></div>
        <div><dt class="label">ایمیل</dt><dd class="mt-2 text-2xl font-black" dir="ltr" style="text-align: right">hi@mino.example</dd></div>
        <div><dt class="label">استودیو</dt><dd class="mt-2 leading-7">تهران، خیابان ولیعصر، کوچه هنر، پلاک ۴<br>شنبه تا پنج‌شنبه، ۱۰ تا ۱۹</dd></div>
      </dl>
      <div class="lg:col-span-8">
        <p v-if="sent" class="border-y border-rule py-16 text-3xl font-black">رسید. زود جواب می‌دهیم<span class="text-accent">.</span></p>
        <form v-else class="grid gap-8 md:grid-cols-2" @submit.prevent="sent = true">
          <label class="m-field"><span>نام</span><input required class="m-input"></label>
          <label class="m-field"><span>ایمیل یا موبایل</span><input required dir="ltr" class="m-input"></label>
          <label class="m-field md:col-span-2"><span>پیام</span><textarea required rows="5" class="m-input" /></label>
          <button class="m-btn m-btn-fill w-fit">ارسال ←</button>
        </form>
      </div>
    </div>
  </div>
</template>
