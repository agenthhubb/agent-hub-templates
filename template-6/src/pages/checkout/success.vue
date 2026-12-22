<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { CircleCheck, Package, Copy } from 'lucide-vue-next'
import { toman, useHead, useToast } from '@templates/storefront'

useHead({ title: 'سفارش ثبت شد | تکانو' })
const route = useRoute()
const id = computed(() => (route.query.id as string) || 'TK-140600')
const amount = computed(() => Number(route.query.amount) || 0)
function copy() {
  navigator.clipboard?.writeText(id.value)
  useToast().push('کد سفارش کپی شد', 'success')
}
</script>

<template>
  <div class="container-x max-w-2xl py-10">
    <div class="card overflow-hidden text-center">
      <div class="bg-gradient-to-b from-emerald-500/10 to-transparent px-6 pb-6 pt-12">
        <div class="mx-auto grid size-20 place-items-center rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-500/30"><CircleCheck class="size-10" /></div>
        <h1 class="mt-6 text-2xl font-black">سفارش شما با موفقیت ثبت شد</h1>
        <p class="mt-2 text-sm text-muted">از خرید شما متشکریم! جزئیات سفارش برایتان پیامک شد.</p>
      </div>
      <div class="mx-6 grid grid-cols-2 gap-3 rounded-3xl bg-page p-5 text-sm">
        <div><p class="text-xs text-muted">کد سفارش</p><button class="mx-auto mt-1 flex items-center gap-1 font-black" dir="ltr" @click="copy">{{ id }} <Copy class="size-3.5 text-muted" /></button></div>
        <div><p class="text-xs text-muted">مبلغ پرداختی</p><p class="mt-1 font-black">{{ toman(amount) }}</p></div>
      </div>
      <ol class="mx-6 my-6 grid grid-cols-4 gap-2 text-[11px]">
        <li v-for="(s, i) in ['ثبت سفارش', 'پردازش', 'ارسال', 'تحویل']" :key="s" class="flex flex-col items-center gap-2" :class="i === 0 ? 'font-bold text-emerald-600' : 'text-muted'">
          <span class="h-1.5 w-full rounded-full" :class="i === 0 ? 'bg-emerald-500' : 'bg-line'" />{{ s }}
        </li>
      </ol>
      <div class="flex flex-col gap-2 p-6 pt-0 sm:flex-row">
        <RouterLink to="/account/orders" class="btn btn-primary flex-1"><Package class="size-4" /> پیگیری سفارش</RouterLink>
        <RouterLink to="/" class="btn btn-ghost flex-1">بازگشت به فروشگاه</RouterLink>
      </div>
    </div>
  </div>
</template>
