<script setup lang="ts">
import { reactive, ref } from 'vue'
import { Plus, Trash2 } from 'lucide-vue-next'
import { addresses, useHead, useToast } from '@templates/storefront'
import VAccount from '@/components/VAccount.vue'
import VDrawer from '@/components/VDrawer.vue'

useHead({ title: 'آدرس‌ها | ولت' })
const list = ref(addresses.map((a) => ({ ...a })))
const open = ref(false)
const form = reactive({ title: '', city: '', line: '', postal: '' })
function save() {
  list.value.push({ id: Date.now(), receiver: 'کاربر نمونه', phone: '۰۹۱۲۰۰۰۰۰۰۰', default: false, ...form })
  Object.assign(form, { title: '', city: '', line: '', postal: '' })
  open.value = false
  useToast().push('آدرس ذخیره شد', 'success')
}
function makeDefault(id: number) {
  list.value.forEach((a) => (a.default = a.id === id))
}
</script>

<template>
  <VAccount title="آدرس‌ها" code="addresses">
    <div class="mb-3 flex justify-end"><button class="v-btn v-btn-volt h-10" @click="open = true"><Plus class="size-4" />آدرس جدید</button></div>
    <div class="grid gap-2 md:grid-cols-2">
      <div v-for="a in list" :key="a.id" class="panel p-5" :class="a.default && 'border-volt/60'">
        <div class="flex items-center gap-2"><b>{{ a.title }}</b><span v-if="a.default" class="v-tag bg-volt/10 text-volt">DEFAULT</span><button class="ms-auto text-dim hover:text-hot" aria-label="حذف" @click="list = list.filter((x) => x.id !== a.id)"><Trash2 class="size-4" /></button></div>
        <p class="mt-2 text-sm leading-7 text-dim">{{ a.city }}، {{ a.line }}</p>
        <p class="mono mt-2 text-[11px] text-dim">ZIP {{ a.postal }}</p>
        <button v-if="!a.default" class="mono mt-3 text-[11px] text-volt" @click="makeDefault(a.id)">SET AS DEFAULT</button>
      </div>
    </div>
    <VDrawer v-model="open" title="آدرس جدید">
      <form id="ad" class="space-y-4" @submit.prevent="save">
        <div><label class="v-label" for="t">عنوان</label><input id="t" v-model="form.title" required class="v-input"></div>
        <div><label class="v-label" for="c">شهر</label><input id="c" v-model="form.city" required class="v-input"></div>
        <div><label class="v-label" for="l">نشانی کامل</label><textarea id="l" v-model="form.line" required rows="4" class="v-input" /></div>
        <div><label class="v-label" for="z">کد پستی</label><input id="z" v-model="form.postal" class="v-input mono" dir="ltr"></div>
      </form>
      <template #footer><button form="ad" class="v-btn v-btn-volt w-full">ذخیره</button></template>
    </VDrawer>
  </VAccount>
</template>
