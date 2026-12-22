<script setup lang="ts">
import { ref } from 'vue'
import { Plus } from 'lucide-vue-next'
import { addresses, useHead, useToast } from '@templates/storefront'
import AccountFrame from '@/components/AccountFrame.vue'
import ZSheet from '@/components/ZSheet.vue'

useHead({ title: 'آدرس‌ها | زیگ' })
const list = ref(addresses.map((a) => ({ ...a })))
const open = ref(false)
</script>

<template>
  <AccountFrame>
    <div class="grid gap-3 md:grid-cols-3">
      <div v-for="a in list" :key="a.id" class="z-panel flex flex-col p-6" :class="a.default && 'ring-2 ring-ink'">
        <div class="flex items-center justify-between"><p class="text-lg font-black">{{ a.title }}</p><span v-if="a.default" class="z-tag bg-lime text-[#121212]">پیش‌فرض</span></div>
        <p class="mt-4 flex-1 text-sm leading-7 text-muted">{{ a.city }}، {{ a.line }}<br>کد پستی {{ a.postal }}</p>
        <div class="mt-6 flex gap-4 text-sm font-bold">
          <button class="underline underline-offset-4" @click="open = true">ویرایش</button>
          <button v-if="!a.default" class="underline underline-offset-4" @click="list.forEach((x) => (x.default = x.id === a.id))">پیش‌فرض شود</button>
          <button class="ms-auto text-muted" @click="list = list.filter((x) => x.id !== a.id)">حذف</button>
        </div>
      </div>
      <button class="grid min-h-56 place-items-center rounded-[1.25rem] border-2 border-dashed border-line font-bold text-muted transition hover:border-ink hover:text-ink" @click="open = true"><span class="flex flex-col items-center gap-2"><Plus class="size-7" /> آدرس جدید</span></button>
    </div>
    <ZSheet v-model="open" title="آدرس">
      <form id="addr" class="grid gap-4" @submit.prevent="open = false; useToast().push('آدرس ذخیره شد', 'success')">
        <div><label class="z-label">عنوان</label><input class="z-input" placeholder="خانه، محل کار…"></div>
        <div class="grid grid-cols-2 gap-3"><div><label class="z-label">استان</label><input class="z-input"></div><div><label class="z-label">شهر</label><input class="z-input"></div></div>
        <div><label class="z-label">نشانی</label><textarea rows="3" class="z-input" required /></div>
        <div class="grid grid-cols-2 gap-3"><div><label class="z-label">کد پستی</label><input class="z-input" dir="ltr"></div><div><label class="z-label">موبایل</label><input class="z-input" dir="ltr"></div></div>
      </form>
      <template #footer><button form="addr" class="z-btn z-btn-ink w-full">ذخیره</button></template>
    </ZSheet>
  </AccountFrame>
</template>
