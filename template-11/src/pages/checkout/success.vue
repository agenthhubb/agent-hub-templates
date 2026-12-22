<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { CheckCircle2, Copy } from 'lucide-vue-next'
import { toman, useHead, useToast } from '@templates/storefront'

useHead({ title: 'سفارش ثبت شد | نوبار' })
const route = useRoute()
const id = computed(() => (route.query.id as string) || 'NB-00000')
const amount = computed(() => Number(route.query.amount) || 0)
const copy = async () => {
  await navigator.clipboard?.writeText(id.value).catch(() => {})
  useToast().push('کد سفارش کپی شد', 'success')
}
</script>

<template>
  <div class="wrap max-w-2xl py-8">
    <div class="card overflow-hidden text-center">
      <div class="sale-band px-6 py-10 text-white"><CheckCircle2 class="mx-auto size-16" /><h1 class="mt-4 text-2xl font-black">سفارش شما با موفقیت ثبت شد</h1><p class="mt-2 text-sm text-white/80">از خرید شما متشکریم! سفارش به‌زودی آماده ارسال می‌شود.</p></div>
      <div class="grid grid-cols-2 gap-px bg-line">
        <div class="bg-surface p-5"><p class="text-xs text-muted">کد سفارش</p><button class="mx-auto mt-1 flex items-center gap-1.5 font-black" dir="ltr" @click="copy">{{ id }}<Copy class="size-3.5 text-muted" /></button></div>
        <div class="bg-surface p-5"><p class="text-xs text-muted">مبلغ پرداختی</p><p class="mt-1 font-black">{{ toman(amount) }}</p></div>
      </div>
      <div class="flex flex-wrap justify-center gap-2 p-6"><RouterLink to="/account/orders" class="btn btn-primary">پیگیری سفارش</RouterLink><RouterLink to="/" class="btn btn-ghost">بازگشت به خانه</RouterLink></div>
    </div>
  </div>
</template>
