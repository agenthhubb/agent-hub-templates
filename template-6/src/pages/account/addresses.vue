<script setup lang="ts">
import { ref } from 'vue'
import { MapPin, Plus, Pencil, Trash2, Phone, Mail } from 'lucide-vue-next'
import { addresses, useHead, useToast } from '@templates/storefront'
import AccountShell from '@/components/AccountShell.vue'
import BottomSheet from '@/components/BottomSheet.vue'

useHead({ title: 'آدرس‌ها | تکانو' })
const list = ref(addresses.map((a) => ({ ...a })))
const open = ref(false)
function makeDefault(id: number) {
  list.value.forEach((a) => (a.default = a.id === id))
}
function remove(id: number) {
  list.value = list.value.filter((a) => a.id !== id)
}
</script>

<template>
  <AccountShell title="آدرس‌ها">
    <div class="grid gap-3 md:grid-cols-2">
      <div v-for="a in list" :key="a.id" class="card p-5" :class="a.default && 'border-brand-300'">
        <div class="flex items-center justify-between">
          <p class="flex items-center gap-2 font-bold"><MapPin class="size-[18px] text-brand-500" /> {{ a.title }}</p>
          <span v-if="a.default" class="badge bg-brand-50 text-brand-600 dark:bg-brand-500/10">پیش‌فرض</span>
          <button v-else class="text-xs font-semibold text-brand-600" @click="makeDefault(a.id)">انتخاب به‌عنوان پیش‌فرض</button>
        </div>
        <p class="mt-3 text-sm leading-7 text-muted">{{ a.city }}، {{ a.line }}</p>
        <ul class="mt-2 space-y-1 text-xs text-muted">
          <li class="flex items-center gap-1.5"><Mail class="size-3.5" /> کد پستی: {{ a.postal }}</li>
          <li class="flex items-center gap-1.5"><Phone class="size-3.5" /> {{ a.receiver }} · {{ a.phone }}</li>
        </ul>
        <div class="mt-4 flex gap-2 border-t border-line pt-4">
          <button class="btn btn-ghost h-9 flex-1 text-xs" @click="open = true"><Pencil class="size-3.5" /> ویرایش</button>
          <button class="btn btn-ghost h-9 text-xs hover:text-brand-600" aria-label="حذف" @click="remove(a.id)"><Trash2 class="size-3.5" /></button>
        </div>
      </div>
      <button class="card grid min-h-52 place-items-center border-2 border-dashed text-muted transition hover:border-brand-400 hover:text-brand-600" @click="open = true">
        <span class="flex flex-col items-center gap-2"><Plus class="size-8" /> افزودن آدرس جدید</span>
      </button>
    </div>
    <BottomSheet v-model="open" title="آدرس">
      <form class="grid gap-3" @submit.prevent="open = false; useToast().push('آدرس ذخیره شد', 'success')">
        <div><label class="label">عنوان آدرس</label><input class="input" placeholder="مثلاً خانه"></div>
        <div class="grid grid-cols-2 gap-3">
          <div><label class="label">استان</label><select class="input"><option>تهران</option><option>اصفهان</option></select></div>
          <div><label class="label">شهر</label><input class="input"></div>
        </div>
        <div><label class="label">نشانی</label><textarea rows="2" class="input" required /></div>
        <div class="grid grid-cols-2 gap-3">
          <div><label class="label">کد پستی</label><input class="input" dir="ltr"></div>
          <div><label class="label">موبایل گیرنده</label><input class="input" dir="ltr"></div>
        </div>
        <button class="btn btn-primary mt-2">ذخیره</button>
      </form>
    </BottomSheet>
  </AccountShell>
</template>
