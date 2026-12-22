<script setup lang="ts">
import { onMounted, reactive } from 'vue'
import { useAuth, useHead, useToast } from '@templates/storefront'
import AccountFrame from '@/components/AccountFrame.vue'
import ZSwitch from '@/components/ZSwitch.vue'

useHead({ title: 'پروفایل | زیگ' })
const auth = useAuth()
const f = reactive({ name: '', phone: '', email: '', birth: '', news: true, sms: false })
onMounted(() => {
  f.name = auth.user.value?.name ?? ''
  f.phone = auth.user.value?.phone ?? ''
})
function save() {
  if (auth.user.value) auth.user.value = { ...auth.user.value, name: f.name, email: f.email }
  useToast().push('ذخیره شد', 'success')
}
</script>

<template>
  <AccountFrame>
    <form class="grid max-w-3xl gap-10 md:grid-cols-[200px_1fr]" @submit.prevent="save">
      <div><p class="font-black">اطلاعات شخصی</p><p class="mt-1 text-sm text-muted">برای ارسال و فاکتور</p></div>
      <div class="grid gap-4 sm:grid-cols-2">
        <div class="sm:col-span-2"><label class="z-label" for="pn">نام کامل</label><input id="pn" v-model="f.name" class="z-input" autocomplete="name"></div>
        <div><label class="z-label" for="pp">موبایل</label><input id="pp" v-model="f.phone" class="z-input" dir="ltr" disabled></div>
        <div><label class="z-label" for="pe">ایمیل</label><input id="pe" v-model="f.email" type="email" class="z-input" dir="ltr" autocomplete="email"></div>
        <div><label class="z-label" for="pb">تاریخ تولد</label><input id="pb" v-model="f.birth" class="z-input" placeholder="۱۳۷۵/۰۶/۱۵"></div>
      </div>
      <div><p class="font-black">اعلان‌ها</p><p class="mt-1 text-sm text-muted">چطور با تو در تماس باشیم؟</p></div>
      <div class="rule border-y border-line">
        <ZSwitch v-model="f.news" label="خبرنامه ایمیلی هفتگی" />
        <ZSwitch v-model="f.sms" label="پیامک تخفیف‌های فوری" />
      </div>
      <div class="flex justify-end gap-2 md:col-span-2"><button type="reset" class="z-btn z-btn-soft">انصراف</button><button class="z-btn z-btn-ink">ذخیره</button></div>
    </form>
  </AccountFrame>
</template>
