<script setup lang="ts">
import { Package, Heart, Wallet, Gift, ChevronLeft } from 'lucide-vue-next'
import { fa, orderLines, orders, toman, useHead, useRecent, useWishlist } from '@templates/storefront'
import PAccount from '@/components/PAccount.vue'
import POrderTag from '@/components/POrderTag.vue'
import PRail from '@/components/PRail.vue'

useHead({ title: 'حساب من | پرتو' })
const wish = useWishlist()
const recent = useRecent()
</script>

<template>
  <PAccount title="داشبورد">
    <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
      <div v-for="s in [[Package, 'سفارش‌ها', fa(orders.length), 'from-primary to-primary-2'], [Heart, 'علاقه‌مندی', 'wish', 'from-[#e46fb1] to-peach'], [Wallet, 'کیف پول', '۲٫۴ م', 'from-mint to-[#8fd3ff]'], [Gift, 'امتیاز', '۱٬۲۵۰', 'from-amber-300 to-peach']]" :key="String(s[1])" class="tile p-5">
        <span class="grid size-11 place-items-center rounded-2xl bg-gradient-to-br text-white" :class="s[3]"><component :is="s[0]" class="size-5" /></span>
        <p class="mt-4 text-2xl font-black"><template v-if="s[2] === 'wish'">{{ fa(wish.ids.value.length) }}</template><template v-else>{{ s[2] }}</template></p>
        <p class="text-xs text-muted">{{ s[1] }}</p>
      </div>
    </div>
    <div class="tile mt-5 p-5">
      <div class="mb-3 flex items-center justify-between"><h2 class="font-black">آخرین سفارش‌ها</h2><RouterLink to="/account/orders" class="flex items-center text-xs font-bold text-primary">همه <ChevronLeft class="size-4" /></RouterLink></div>
      <RouterLink v-for="o in orders.slice(0, 3)" :key="o.id" :to="`/account/orders/${o.id}`" class="flex items-center gap-3 rounded-3xl p-3 hover:bg-primary/[.05]">
        <div class="flex -space-x-3 space-x-reverse"><img v-for="l in orderLines(o)" :key="l.productId" :src="l.product.image" alt="" class="size-12 rounded-2xl border-2 border-card object-cover"></div>
        <div class="flex-1"><p class="font-mono text-sm font-bold" dir="ltr">{{ o.id }}</p><p class="text-[11px] text-muted">{{ o.date }}</p></div>
        <POrderTag :status="o.status" /><b class="hidden text-sm sm:block">{{ toman(o.total) }}</b>
      </RouterLink>
    </div>
    <div v-if="recent.items.value.length" class="mt-8"><PRail :products="recent.items.value" title="بازدیدهای اخیر" emoji="👀" /></div>
  </PAccount>
</template>
