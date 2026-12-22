<script setup lang="ts">
import { Heart } from 'lucide-vue-next'
useHead({ title: 'علاقه‌مندی‌ها | تکانو' })
const wish = useWishlist()
</script>

<template>
  <AccountShell title="علاقه‌مندی‌ها">
    <ClientOnly>
      <EmptyState v-if="!wish.items.value.length" title="لیست علاقه‌مندی‌ها خالی است" text="با زدن آیکون قلب روی هر کالا، آن را اینجا ذخیره کنید.">
        <template #icon><Heart /></template>
        <NuxtLink to="/shop" class="btn btn-primary">مشاهده کالاها</NuxtLink>
      </EmptyState>
      <div v-else class="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
        <ProductCard v-for="p in wish.items.value" :key="p.id" :product="p" />
      </div>
    </ClientOnly>
  </AccountShell>
</template>
