<script setup lang="ts">
import { Heart } from 'lucide-vue-next'
import { useHead, useWishlist } from '@templates/storefront'
import AccountShell from '@/components/AccountShell.vue'
import EmptyState from '@/components/EmptyState.vue'
import ProductCard from '@/components/ProductCard.vue'

useHead({ title: 'علاقه‌مندی‌ها | تکانو' })
const wish = useWishlist()
</script>

<template>
  <AccountShell title="علاقه‌مندی‌ها">
    <EmptyState v-if="!wish.items.value.length" title="لیست علاقه‌مندی‌ها خالی است" text="با زدن آیکون قلب روی هر کالا، آن را اینجا ذخیره کنید.">
      <template #icon><Heart /></template>
      <RouterLink to="/shop" class="btn btn-primary">مشاهده کالاها</RouterLink>
    </EmptyState>
    <div v-else class="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
      <ProductCard v-for="p in wish.items.value" :key="p.id" :product="p" />
    </div>
  </AccountShell>
</template>
