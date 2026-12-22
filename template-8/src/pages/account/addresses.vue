<script setup lang="ts">
import { reactive, ref } from 'vue'
import { MapPin, Plus, Pencil, Trash2 } from 'lucide-vue-next'
import { addresses, useHead, useToast } from '@templates/storefront'
import PAccount from '@/components/PAccount.vue'
import PModal from '@/components/PModal.vue'

useHead({ title: 'آدرس‌ها | پرتو' })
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
  <PAccount title="آدرس‌ها">
    <div class="grid gap-3 md:grid-cols-2">
      <div v-for="a in list" :key="a.id" class="tile p-5">
        <div class="flex items-center gap-2"><MapPin class="size-4 text-primary" /><b>{{ a.title }}</b><span v-if="a.default" class="p-badge bg-primary/10 text-primary">پیش‌فرض</span>
          <span class="ms-auto flex"><button class="p-round size-9" aria-label="ویرایش"><Pencil class="size-4" /></button><button class="p-round size-9 text-rose-500" aria-label="حذف" @click="list = list.filter((x) => x.id !== a.id)"><Trash2 class="size-4" /></button></span>
        </div>
        <p class="mt-3 text-sm leading-7 text-muted">{{ a.city }}، {{ a.line }}</p>
        <p class="mt-2 text-xs text-muted">کد پستی {{ a.postal }}</p>
      </div>
      <button class="grid min-h-40 place-items-center rounded-[1.75rem] border-2 border-dashed border-primary/30 text-sm font-bold text-primary hover:bg-primary/[.04]" @click="open = true"><span class="flex flex-col items-center gap-2"><Plus class="size-6" />افزودن آدرس جدید</span></button>
    </div>
    <PModal v-model="open" title="آدرس جدید">
      <form id="addr" class="space-y-3" @submit.prevent="save">
        <div class="grid grid-cols-2 gap-3">
          <div><label class="p-label" for="at">عنوان</label><input id="at" v-model="form.title" required class="p-input" placeholder="خانه"></div>
          <div><label class="p-label" for="ac">شهر</label><input id="ac" v-model="form.city" required class="p-input"></div>
        </div>
        <div><label class="p-label" for="al">نشانی</label><textarea id="al" v-model="form.line" required rows="3" class="p-input" /></div>
        <div><label class="p-label" for="ap">کد پستی</label><input id="ap" v-model="form.postal" class="p-input" dir="ltr"></div>
      </form>
      <template #footer><button form="addr" class="p-btn p-btn-main w-full">ذخیره آدرس</button></template>
    </PModal>
  </PAccount>
</template>
