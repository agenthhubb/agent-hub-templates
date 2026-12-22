<script setup lang="ts">
import { onMounted, reactive } from 'vue'
import { useAuth, useHead, useTheme, useToast } from '@templates/storefront'
import VAccount from '@/components/VAccount.vue'
import VSwitch from '@/components/VSwitch.vue'

useHead({ title: 'تنظیمات حساب | ولت' })
const auth = useAuth()
const { dark, toggle } = useTheme()
const form = reactive({ name: '', email: '', news: true, price: true })
onMounted(() => {
  form.name = auth.user.value?.name ?? ''
  form.email = auth.user.value?.email ?? ''
})
function save() {
  if (auth.user.value) auth.user.value = { ...auth.user.value, name: form.name, email: form.email }
  useToast().push('تنظیمات ذخیره شد', 'success')
}
</script>

<template>
  <VAccount title="تنظیمات" code="settings">
    <form class="space-y-4" @submit.prevent="save">
      <div class="panel grid gap-4 p-5 md:grid-cols-2">
        <p class="kicker md:col-span-2">// profile</p>
        <div><label class="v-label" for="n">نام</label><input id="n" v-model="form.name" class="v-input"></div>
        <div><label class="v-label" for="e">ایمیل</label><input id="e" v-model="form.email" type="email" dir="ltr" class="v-input"></div>
        <div><label class="v-label" for="m">موبایل</label><input id="m" :value="auth.user.value?.phone ?? ''" disabled dir="ltr" class="v-input mono opacity-60"></div>
      </div>
      <div class="panel rows px-5">
        <p class="kicker py-3">// notifications &amp; display</p>
        <VSwitch v-model="form.news" label="خبرنامه هفتگی" />
        <VSwitch v-model="form.price" label="اعلان کاهش قیمت علاقه‌مندی‌ها" />
        <VSwitch :model-value="dark" label="حالت تاریک" @update:model-value="toggle" />
      </div>
      <button class="v-btn v-btn-volt">ذخیره تغییرات</button>
    </form>
  </VAccount>
</template>
