<script setup lang="ts">
import { onMounted, reactive } from 'vue'
import { useAuth, useHead, useToast } from '@templates/storefront'
import MAccount from '@/components/MAccount.vue'
import MCheck from '@/components/MCheck.vue'

useHead({ title: 'مشخصات — مینو' })
const auth = useAuth()
const form = reactive({ name: '', email: '', letter: true })
onMounted(() => {
  form.name = auth.user.value?.name ?? ''
  form.email = auth.user.value?.email ?? ''
})
function save() {
  if (auth.user.value) auth.user.value = { ...auth.user.value, name: form.name, email: form.email }
  useToast().push('ذخیره شد', 'success')
}
</script>

<template>
  <MAccount title="مشخصات">
    <form class="max-w-xl space-y-8" @submit.prevent="save">
      <label class="m-field"><span>نام</span><input v-model="form.name" class="m-input"></label>
      <label class="m-field"><span>ایمیل</span><input v-model="form.email" type="email" dir="ltr" class="m-input"></label>
      <label class="m-field"><span>موبایل (غیرقابل تغییر)</span><input :value="auth.user.value?.phone ?? ''" disabled dir="ltr" class="m-input num text-mute"></label>
      <div class="border-y border-soft"><MCheck v-model="form.letter" label="نامه ماهانه مینو را بفرست" /></div>
      <button class="m-btn m-btn-fill">ذخیره</button>
    </form>
  </MAccount>
</template>
