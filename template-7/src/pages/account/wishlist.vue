<script setup lang="ts">
import { useHead, useWishlist } from '@templates/storefront'
import AccountFrame from '@/components/AccountFrame.vue'
import ZCard from '@/components/ZCard.vue'
import ZEmpty from '@/components/ZEmpty.vue'

useHead({ title: 'ذخیره‌شده‌ها | زیگ' })
const wish = useWishlist()
</script>

<template>
  <AccountFrame>
    <ZEmpty v-if="!wish.items.value.length" title="هنوز چیزی ذخیره نکرده‌ای" text="روی قلب هر کالا بزن تا اینجا بماند." mark="♡">
      <RouterLink to="/shop" class="z-btn z-btn-ink">گشتن در فروشگاه</RouterLink>
    </ZEmpty>
    <div v-else class="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
      <ZCard v-for="p in wish.items.value" :key="p.id" :product="p" />
    </div>
  </AccountFrame>
</template>
