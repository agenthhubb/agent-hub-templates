<script setup lang="ts">
import { useHead, useWishlist } from '@templates/storefront'
import VAccount from '@/components/VAccount.vue'
import VCard from '@/components/VCard.vue'
import VEmpty from '@/components/VEmpty.vue'

useHead({ title: 'علاقه‌مندی‌ها | ولت' })
const wish = useWishlist()
</script>

<template>
  <VAccount title="علاقه‌مندی‌ها" code="wishlist">
    <div v-if="wish.items.value.length" class="grid grid-cols-2 gap-2 md:grid-cols-3"><VCard v-for="p in wish.items.value" :key="p.id" :product="p" /></div>
    <VEmpty v-else code="0 ITEMS" title="لیست علاقه‌مندی خالی است"><RouterLink to="/shop" class="v-btn v-btn-volt">مرور کالاها</RouterLink></VEmpty>
  </VAccount>
</template>
