<script setup lang="ts">
import { Heart } from 'lucide-vue-next'
import { useHead, useWishlist } from '@templates/storefront'
import AccountShell from '@/components/AccountShell.vue'
import EmptyState from '@/components/EmptyState.vue'
import ProductCard from '@/components/ProductCard.vue'

useHead({ title: 'علاقه‌مندی‌ها | ساتیا' })
const wish = useWishlist()
</script>

<template>
  <AccountShell title="علاقه‌مندی‌ها">
    <div v-if="wish.items.value.length" class="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4"><ProductCard v-for="p in wish.items.value" :key="p.id" :product="p" /></div>
    <EmptyState v-else title="لیست علاقه‌مندی خالی است" text="با زدن قلب روی هر کالا، آن را اینجا ذخیره کنید."><template #icon><Heart class="size-9" /></template><RouterLink to="/shop" class="btn btn-primary">رفتن به فروشگاه</RouterLink></EmptyState>
  </AccountShell>
</template>
