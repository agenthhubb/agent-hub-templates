<script setup lang="ts">
import { reactive, ref } from 'vue'
import { MapPin, Plus, Pencil, Trash2 } from 'lucide-vue-next'
import { addresses, useHead } from '@templates/storefront'
import AccountShell from '@/components/AccountShell.vue'
import Modal from '@/components/Modal.vue'

useHead({ title: 'آدرس‌ها | ساتیا' })
const list = ref([...addresses])
const open = ref(false)
const form = reactive({ title: '', city: '', line: '', postal: '' })
function save() {
  list.value.push({ id: Date.now(), receiver: 'کاربر نمونه', phone: '۰۹۱۲۰۰۰۰۰۰۰', default: false, ...form })
  Object.assign(form, { title: '', city: '', line: '', postal: '' })
  open.value = false
}
</script>

<template>
  <AccountShell title="آدرس‌ها">
    <div class="mb-4 flex items-center justify-between"><h1 class="text-lg font-black">آدرس‌های من</h1><button class="btn btn-primary h-10" @click="open = true"><Plus class="size-4" />آدرس جدید</button></div>
    <div class="grid gap-3 md:grid-cols-2">
      <article v-for="a in list" :key="a.id" class="card p-5" :class="a.default && 'border-primary'">
        <div class="flex items-center gap-2"><MapPin class="size-5 text-primary" /><p class="font-black">{{ a.title }}</p><span v-if="a.default" class="badge bg-primary-soft text-primary">پیش‌فرض</span>
          <div class="ms-auto flex"><button class="icon-btn size-8" aria-label="ویرایش"><Pencil class="size-4" /></button><button class="icon-btn size-8 hover:text-hot" aria-label="حذف" @click="list = list.filter((x) => x.id !== a.id)"><Trash2 class="size-4" /></button></div>
        </div>
        <p class="mt-3 text-sm leading-7 text-muted">{{ a.city }}، {{ a.line }}</p>
        <div class="mt-3 flex flex-wrap gap-x-5 gap-y-1 border-t border-line pt-3 text-xs text-muted"><span>{{ a.receiver }}</span><span>{{ a.phone }}</span><span>کد پستی {{ a.postal }}</span></div>
      </article>
    </div>
    <Modal v-model="open" title="افزودن آدرس">
      <form id="ad" class="grid gap-4" @submit.prevent="save">
        <div class="grid grid-cols-2 gap-4"><div><label class="label" for="t1">عنوان</label><input id="t1" v-model="form.title" required class="input"></div><div><label class="label" for="t2">شهر</label><input id="t2" v-model="form.city" required class="input"></div></div>
        <div><label class="label" for="t3">نشانی</label><textarea id="t3" v-model="form.line" required rows="3" class="input" /></div>
        <div><label class="label" for="t4">کد پستی</label><input id="t4" v-model="form.postal" class="input"></div>
      </form>
      <template #footer><button form="ad" class="btn btn-primary w-full">ذخیره</button></template>
    </Modal>
  </AccountShell>
</template>
