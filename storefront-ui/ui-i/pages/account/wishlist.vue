<script setup lang="ts">
import { Heart } from 'lucide-vue-next'
useHead({ title: 'علاقه‌مندی‌ها | ساتیا' })
const wish = useWishlist()
</script>

<template>
  <AccountShell title="علاقه‌مندی‌ها">
    <ClientOnly>
      <div v-if="wish.items.value.length" class="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4"><ProductCard v-for="p in wish.items.value" :key="p.id" :product="p" /></div>
      <EmptyState v-else title="لیست علاقه‌مندی خالی است" text="با زدن قلب روی هر کالا، آن را اینجا ذخیره کنید."><template #icon><Heart class="size-9" /></template><NuxtLink to="/shop" class="btn btn-primary">رفتن به فروشگاه</NuxtLink></EmptyState>
    </ClientOnly>
  </AccountShell>
</template>
