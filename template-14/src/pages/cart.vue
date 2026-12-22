<script setup lang="ts">
import { computed, ref } from 'vue'
import { Trash2, Truck, TicketPercent, ShieldCheck, ShoppingCart, Bookmark } from 'lucide-vue-next'
import { FREE_SHIPPING_THRESHOLD, byTag, fa, toman, useCart, useHead, useWishlist } from '@templates/storefront'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import EmptyState from '@/components/EmptyState.vue'
import ProductRail from '@/components/ProductRail.vue'
import Qty from '@/components/Qty.vue'

useHead({ title: 'سبد خرید | ساتیا' })
const cart = useCart()
const code = ref('')
const msg = ref<{ ok: boolean; t: string } | null>(null)
const apply = () => (msg.value = cart.applyCoupon(code.value) ? { ok: true, t: 'کد تخفیف اعمال شد' } : { ok: false, t: 'کد تخفیف معتبر نیست' })
const wish = useWishlist()
const later = (id: number, color?: string) => {
  if (!wish.has(id)) wish.toggle(id)
  cart.remove(id, color)
}
const pct = computed(() => Math.min(100, (cart.subtotal.value / FREE_SHIPPING_THRESHOLD) * 100))
</script>

<template>
  <div class="wrap">
    <Breadcrumbs :items="[{ label: 'سبد خرید' }]" />
    <EmptyState v-if="!cart.items.value.length" title="سبد خرید شما خالی است" text="می‌توانید برای مشاهده محصولات بیشتر به صفحات زیر بروید."><template #icon><ShoppingCart class="size-9" /></template><RouterLink to="/shop" class="btn btn-primary">رفتن به فروشگاه</RouterLink></EmptyState>
    <div v-else class="grid gap-5 lg:grid-cols-[1fr_360px]">
      <section class="min-w-0 space-y-4">
        <div class="card p-4">
          <p class="mb-2 flex items-center gap-2 text-sm font-semibold"><Truck class="size-4 text-primary" /><template v-if="cart.freeShippingLeft.value">با {{ toman(cart.freeShippingLeft.value) }} خرید بیشتر، ارسال رایگان می‌شود</template><template v-else>تبریک! ارسال این سفارش رایگان است</template></p>
          <div class="h-2 overflow-hidden rounded-full bg-sunken"><div class="h-full rounded-full bg-gradient-to-l from-primary to-primary-2 transition-all" :style="{ width: pct + '%' }" /></div>
        </div>
        <div class="card divide px-4 md:px-6">
          <div class="flex items-center justify-between py-4"><h1 class="text-lg font-black">سبد خرید <span class="text-sm font-medium text-muted">{{ fa(cart.count.value) }} کالا</span></h1><button class="text-xs font-bold text-hot" @click="cart.clear()">حذف همه</button></div>
          <article v-for="l in cart.items.value" :key="l.productId + (l.color ?? '')" class="flex gap-4 py-5">
            <RouterLink :to="`/product/${l.product.slug}`" class="shrink-0"><img :src="l.product.image" :alt="l.product.title" class="size-24 rounded-2xl object-cover md:size-28"></RouterLink>
            <div class="flex min-w-0 flex-1 flex-col gap-2">
              <RouterLink :to="`/product/${l.product.slug}`" class="line-clamp-2 text-sm font-bold leading-7 hover:text-primary">{{ l.product.title }}</RouterLink>
              <div class="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                <span v-if="l.color" class="flex items-center gap-1.5"><span class="size-3 rounded-full border border-black/10" :style="{ background: l.product.colors.find((c) => c.name === l.color)?.hex }" />{{ l.color }}</span>
                <span class="flex items-center gap-1"><ShieldCheck class="size-3.5 text-primary" />گارانتی ۱۸ ماهه</span>
              </div>
              <div class="mt-auto flex flex-wrap items-center justify-between gap-3">
                <div class="flex items-center gap-2"><Qty :model-value="l.qty" :max="l.product.stock" @update:model-value="(v) => cart.setQty(l.productId, v, l.color)" /><button class="btn btn-ghost h-9 px-3 text-xs" @click="later(l.productId, l.color)"><Bookmark class="size-3.5" />خرید بعدی</button></div>
                <div class="text-left"><p v-if="l.product.oldPrice" class="text-[11px] font-bold text-hot">{{ toman((l.product.oldPrice - l.product.price) * l.qty) }} تخفیف</p><b>{{ toman(l.product.price * l.qty) }}</b></div>
              </div>
            </div>
            <button class="self-start text-muted hover:text-hot" aria-label="حذف" @click="cart.remove(l.productId, l.color)"><Trash2 class="size-4" /></button>
          </article>
        </div>
      </section>
      <aside>
        <div class="card space-y-4 p-5 lg:sticky lg:top-24">
          <div class="flex justify-between text-sm"><span class="text-muted">قیمت کالاها ({{ fa(cart.count.value) }})</span><span>{{ toman(cart.listTotal.value) }}</span></div>
          <div v-if="cart.savings.value" class="flex justify-between text-sm text-hot"><span>سود شما از خرید</span><span>{{ toman(cart.savings.value) }}</span></div>
          <div v-if="cart.couponDiscount.value" class="flex justify-between text-sm text-primary"><span>کد تخفیف {{ cart.coupon.value }}</span><span>−{{ toman(cart.couponDiscount.value) }}</span></div>
          <div class="flex justify-between border-t border-line pt-4 font-black"><span>جمع سبد خرید</span><span>{{ toman(cart.subtotal.value - cart.couponDiscount.value) }}</span></div>
          <form class="flex gap-2" @submit.prevent="apply"><div class="relative flex-1"><TicketPercent class="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted" /><input v-model="code" class="input h-11 pr-9" placeholder="کد تخفیف (YALDA)" aria-label="کد تخفیف"></div><button class="btn btn-soft h-11">ثبت</button></form>
          <p v-if="msg" class="text-xs font-bold" :class="msg.ok ? 'text-primary' : 'text-hot'">{{ msg.t }}</p>
          <RouterLink to="/checkout" class="btn btn-primary h-12 w-full">ادامه فرایند خرید</RouterLink>
          <p class="text-[11px] leading-5 text-muted">هزینه ارسال در مرحله بعد بر اساس آدرس و روش ارسال محاسبه می‌شود.</p>
        </div>
      </aside>
    </div>
    <div class="mt-12"><ProductRail :products="byTag('popular')" title="شاید بپسندید" icon="Sparkles" /></div>
  </div>
</template>
