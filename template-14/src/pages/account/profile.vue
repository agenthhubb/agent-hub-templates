<script setup lang="ts">
import { onMounted, reactive } from 'vue'
import { useAuth, useHead, useToast } from '@templates/storefront'
import AccountShell from '@/components/AccountShell.vue'
import Toggle from '@/components/Toggle.vue'

useHead({ title: 'اطلاعات حساب | ساتیا' })
const auth = useAuth()
const f = reactive({ name: '', phone: '', email: '', birth: '', news: true, sms: false })
onMounted(() => Object.assign(f, { name: auth.user.value?.name ?? 'کاربر نمونه', phone: auth.user.value?.phone ?? '09120000000' }))
function save() {
  if (auth.user.value) auth.user.value = { ...auth.user.value, name: f.name, email: f.email }
  useToast().push('اطلاعات حساب ذخیره شد', 'success')
}
</script>

<template>
  <AccountShell title="اطلاعات حساب">
    <form class="card p-5 md:p-6" @submit.prevent="save">
      <h1 class="mb-5 text-lg font-black">اطلاعات حساب کاربری</h1>
      <div class="grid gap-4 md:grid-cols-2">
        <div><label class="label" for="p1">نام و نام خانوادگی</label><input id="p1" v-model="f.name" class="input"></div>
        <div><label class="label" for="p2">شماره موبایل</label><input id="p2" v-model="f.phone" class="input text-left" dir="ltr" disabled></div>
        <div><label class="label" for="p3">ایمیل</label><input id="p3" v-model="f.email" type="email" class="input text-left" dir="ltr" placeholder="name@example.com"></div>
        <div><label class="label" for="p4">تاریخ تولد</label><input id="p4" v-model="f.birth" class="input" placeholder="۱۳۷۵/۰۱/۰۱"></div>
      </div>
      <div class="divide mt-6 border-t border-line"><Toggle v-model="f.news" label="دریافت خبرنامه و پیشنهادهای ویژه" /><Toggle v-model="f.sms" label="اطلاع‌رسانی پیامکی وضعیت سفارش" /></div>
      <button class="btn btn-primary mt-6">ذخیره تغییرات</button>
    </form>
  </AccountShell>
</template>
