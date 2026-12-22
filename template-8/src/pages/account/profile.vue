<script setup lang="ts">
import { onMounted, reactive } from 'vue'
import { useAuth, useHead, useToast } from '@templates/storefront'
import PAccount from '@/components/PAccount.vue'
import PSwitch from '@/components/PSwitch.vue'

useHead({ title: 'پروفایل | پرتو' })
const auth = useAuth()
const form = reactive({ name: '', email: '', birth: '', news: true, sms: true })
onMounted(() => {
  form.name = auth.user.value?.name ?? ''
  form.email = auth.user.value?.email ?? ''
})
function save() {
  if (auth.user.value) auth.user.value = { ...auth.user.value, name: form.name, email: form.email }
  useToast().push('تغییرات ذخیره شد', 'success')
}
</script>

<template>
  <PAccount title="پروفایل">
    <form class="tile space-y-5 p-6" @submit.prevent="save">
      <div class="grid gap-4 md:grid-cols-2">
        <div><label class="p-label" for="pn">نام و نام خانوادگی</label><input id="pn" v-model="form.name" class="p-input"></div>
        <div><label class="p-label" for="pp">موبایل</label><input id="pp" :value="auth.user.value?.phone ?? ''" disabled dir="ltr" class="p-input opacity-60"></div>
        <div><label class="p-label" for="pe">ایمیل</label><input id="pe" v-model="form.email" type="email" dir="ltr" class="p-input"></div>
        <div><label class="p-label" for="pb">تاریخ تولد</label><input id="pb" v-model="form.birth" class="p-input" placeholder="۱۳۷۵/۰۶/۱۵"></div>
      </div>
      <div class="sep rounded-3xl bg-primary/[.04] px-4">
        <PSwitch v-model="form.news" label="دریافت خبرنامه ایمیلی" />
        <PSwitch v-model="form.sms" label="پیامک پیشنهادهای ویژه" />
      </div>
      <button class="p-btn p-btn-main">ذخیره تغییرات</button>
    </form>
  </PAccount>
</template>
