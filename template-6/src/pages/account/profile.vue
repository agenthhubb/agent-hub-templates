<script setup lang="ts">
import { onMounted, reactive } from 'vue'
import { useAuth, useHead, useToast } from '@templates/storefront'
import AccountShell from '@/components/AccountShell.vue'
import Toggle from '@/components/Toggle.vue'

useHead({ title: 'اطلاعات حساب | تکانو' })
const auth = useAuth()
const form = reactive({ name: '', phone: '', email: '', nationalId: '', birth: '', newsletter: true })
onMounted(() => {
  form.name = auth.user.value?.name ?? ''
  form.phone = auth.user.value?.phone ?? ''
})
function save() {
  if (auth.user.value) auth.user.value = { ...auth.user.value, name: form.name, email: form.email }
  useToast().push('اطلاعات حساب ذخیره شد', 'success')
}
</script>

<template>
  <AccountShell title="اطلاعات حساب">
    <form class="card grid gap-5 p-6 md:grid-cols-2" @submit.prevent="save">
      <div><label class="label" for="n">نام و نام خانوادگی</label><input id="n" v-model="form.name" class="input" autocomplete="name"></div>
      <div><label class="label" for="p">شماره موبایل</label><input id="p" v-model="form.phone" class="input" dir="ltr" disabled></div>
      <div><label class="label" for="e">ایمیل</label><input id="e" v-model="form.email" type="email" class="input" dir="ltr" autocomplete="email"></div>
      <div><label class="label" for="b">تاریخ تولد</label><input id="b" v-model="form.birth" class="input" placeholder="۱۳۷۵/۰۶/۱۵"></div>
      <div class="md:col-span-2">
        <Toggle v-model="form.newsletter" label="دریافت خبرنامه و پیشنهادهای ویژه" />
      </div>
      <div class="flex justify-end gap-2 border-t border-line pt-5 md:col-span-2">
        <button type="reset" class="btn btn-ghost">انصراف</button>
        <button class="btn btn-primary">ذخیره تغییرات</button>
      </div>
    </form>
  </AccountShell>
</template>
