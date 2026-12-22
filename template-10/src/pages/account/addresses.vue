<script setup lang="ts">
import { reactive, ref } from 'vue'
import { addresses, useHead, useToast } from '@templates/storefront'
import MAccount from '@/components/MAccount.vue'
import MSheet from '@/components/MSheet.vue'

useHead({ title: 'آدرس‌ها — مینو' })
const list = ref(addresses.map((a) => ({ ...a })))
const open = ref(false)
const form = reactive({ title: '', city: '', line: '', postal: '' })
function save() {
  list.value.push({ id: Date.now(), receiver: 'کاربر نمونه', phone: '۰۹۱۲۰۰۰۰۰۰۰', default: false, ...form })
  Object.assign(form, { title: '', city: '', line: '', postal: '' })
  open.value = false
  useToast().push('آدرس اضافه شد', 'success')
}
</script>

<template>
  <MAccount title="آدرس‌ها">
    <div class="grid gap-px border border-rule bg-rule md:grid-cols-3">
      <div v-for="a in list" :key="a.id" class="flex flex-col bg-bg p-6">
        <p class="flex items-baseline justify-between"><b class="text-lg">{{ a.title }}</b><span v-if="a.default" class="label text-accent">پیش‌فرض</span></p>
        <p class="mt-3 flex-1 text-sm leading-7">{{ a.city }}، {{ a.line }}</p>
        <p class="num label mt-3">کد پستی {{ a.postal }}</p>
        <button class="m-link mt-4 w-fit text-xs text-mute" @click="list = list.filter((x) => x.id !== a.id)">حذف</button>
      </div>
      <button class="grid min-h-48 place-items-center bg-bg text-sm hover:bg-sub" @click="open = true">+ آدرس جدید</button>
    </div>
    <MSheet v-model="open" title="آدرس جدید">
      <form id="na" class="space-y-6" @submit.prevent="save">
        <label class="m-field"><span>عنوان</span><input v-model="form.title" required class="m-input"></label>
        <label class="m-field"><span>شهر</span><input v-model="form.city" required class="m-input"></label>
        <label class="m-field"><span>نشانی</span><textarea v-model="form.line" required rows="3" class="m-input" /></label>
        <label class="m-field"><span>کد پستی</span><input v-model="form.postal" class="m-input num" dir="ltr"></label>
      </form>
      <template #footer><button form="na" class="m-btn m-btn-fill w-full">ذخیره</button></template>
    </MSheet>
  </MAccount>
</template>
