<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Package, PartyPopper } from 'lucide-vue-next'
import { toman, useHead } from '@templates/storefront'

useHead({ title: 'سفارش ثبت شد | پرتو' })
const route = useRoute()
const id = computed(() => (route.query.id as string) || 'PR-00000')
const amount = computed(() => Number(route.query.amount) || 0)
</script>

<template>
  <div class="box grid min-h-[60dvh] place-items-center">
    <div class="tile relative w-full max-w-xl overflow-hidden p-8 text-center md:p-12">
      <div class="pointer-events-none absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-gradient-to-br from-primary/40 to-peach/40 blur-3xl" />
      <span class="relative mx-auto grid size-24 place-items-center rounded-full bg-gradient-to-br from-primary to-primary-2 text-white shadow-2xl shadow-primary/40"><PartyPopper class="size-11" /></span>
      <h1 class="relative mt-6 text-3xl font-black">سفارشت ثبت شد!</h1>
      <p class="relative mt-3 leading-7 text-muted">مبلغ {{ toman(amount) }} پرداخت شد. به‌زودی پیامکی با کد رهگیری برایت می‌فرستیم.</p>
      <div class="relative mt-6 inline-flex items-center gap-3 rounded-full bg-primary/[.07] px-5 py-3 text-sm"><Package class="size-4 text-primary" />شماره سفارش: <b dir="ltr" class="font-mono">{{ id }}</b></div>
      <div class="relative mt-8 flex flex-wrap justify-center gap-2">
        <RouterLink to="/account/orders" class="p-btn p-btn-main">پیگیری سفارش</RouterLink>
        <RouterLink to="/shop" class="p-btn p-btn-ghost">ادامه خرید</RouterLink>
      </div>
    </div>
  </div>
</template>
