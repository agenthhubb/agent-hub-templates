<script setup lang="ts">
import { useRoute } from 'vue-router'
import { Check, Truck, Package, ClipboardCheck, Home, Copy, FileText, RotateCcw } from 'lucide-vue-next'
import { fa, getProductById, orders, toman, useHead, useToast } from '@templates/storefront'
import AccountShell from '@/components/AccountShell.vue'
import OrderStatus from '@/components/OrderStatus.vue'

const route = useRoute()
const order = orders.find((o) => o.id === route.params.id)
if (!order) throw new Error('سفارش پیدا نشد')
useHead({ title: `سفارش ${order.id} | تکانو` })
const steps = [
  { label: 'ثبت سفارش', icon: ClipboardCheck },
  { label: 'پردازش انبار', icon: Package },
  { label: 'تحویل به پست', icon: Truck },
  { label: 'تحویل مشتری', icon: Home },
]
const reached = { processing: 1, shipped: 2, delivered: 3, cancelled: -1 }[order.status]
const lines = order.items.map((it) => ({ ...it, product: getProductById(it.productId)! }))
</script>

<template>
  <AccountShell :title="`جزئیات سفارش`">
    <div class="space-y-4">
      <div class="card flex flex-wrap items-center gap-x-8 gap-y-3 p-5 text-sm">
        <div><p class="text-xs text-muted">کد سفارش</p><p class="font-black" dir="ltr">{{ order!.id }}</p></div>
        <div><p class="text-xs text-muted">تاریخ ثبت</p><p class="font-bold">{{ order!.date }}</p></div>
        <div><p class="text-xs text-muted">مبلغ کل</p><p class="font-bold">{{ toman(order!.total) }}</p></div>
        <OrderStatus :status="order!.status" class="ms-auto" />
      </div>

      <div v-if="order!.status !== 'cancelled'" class="card p-5">
        <ol class="flex items-start">
          <template v-for="(s, i) in steps" :key="s.label">
            <li class="flex w-20 flex-col items-center gap-2 text-center text-[11px]" :class="i <= reached ? 'font-bold text-brand-600' : 'text-muted'">
              <span class="grid size-11 place-items-center rounded-full" :class="i < reached ? 'bg-brand-500 text-white' : i === reached ? 'bg-brand-50 ring-2 ring-brand-500 dark:bg-brand-500/10' : 'bg-page'">
                <Check v-if="i < reached" class="size-5" /><component :is="s.icon" v-else class="size-5" />
              </span>{{ s.label }}
            </li>
            <li v-if="i < steps.length - 1" class="mt-5 h-0.5 flex-1 rounded-full" :class="i < reached ? 'bg-brand-500' : 'bg-line'" aria-hidden="true" />
          </template>
        </ol>
        <div v-if="order!.tracking" class="mt-5 flex items-center justify-between rounded-2xl bg-page p-4 text-sm">
          <span class="text-muted">کد رهگیری مرسوله</span>
          <button class="flex items-center gap-1 font-bold" @click="useToast().push('کد رهگیری کپی شد', 'success')">{{ order!.tracking }} <Copy class="size-4 text-muted" /></button>
        </div>
      </div>
      <p v-else class="card p-5 text-sm text-brand-600">این سفارش لغو شده و مبلغ آن به کیف پول شما بازگردانده شده است.</p>

      <div class="card p-5">
        <p class="mb-2 font-extrabold">کالاها</p>
        <div class="divide-line">
          <div v-for="l in lines" :key="l.productId" class="flex items-center gap-4 py-4">
            <img :src="l.product.image" alt="" class="size-20 rounded-2xl bg-page object-cover">
            <div class="flex-1">
              <RouterLink :to="`/product/${l.product.slug}`" class="text-sm font-bold leading-7 hover:text-brand-600">{{ l.product.title }}</RouterLink>
              <p class="text-xs text-muted">تعداد: {{ fa(l.qty) }}</p>
            </div>
            <p class="text-sm font-bold">{{ toman(l.product.price * l.qty) }}</p>
          </div>
        </div>
      </div>

      <div class="grid gap-4 md:grid-cols-2">
        <div class="card p-5 text-sm">
          <p class="mb-2 font-extrabold">آدرس تحویل</p>
          <p class="leading-7 text-muted">{{ order!.address }}</p>
        </div>
        <div class="card flex flex-wrap items-center gap-2 p-5">
          <button class="btn btn-ghost flex-1"><FileText class="size-4" /> مشاهده فاکتور</button>
          <button v-if="order!.status === 'delivered'" class="btn btn-soft flex-1"><RotateCcw class="size-4" /> درخواست مرجوعی</button>
        </div>
      </div>
    </div>
  </AccountShell>
</template>
