<script setup lang="ts">
useHead({ title: 'علاقه‌مندی‌ها | ولت' })
const wish = useWishlist()
</script>

<template>
  <VAccount title="علاقه‌مندی‌ها" code="wishlist">
    <ClientOnly>
      <div v-if="wish.items.value.length" class="grid grid-cols-2 gap-2 md:grid-cols-3"><VCard v-for="p in wish.items.value" :key="p.id" :product="p" /></div>
      <VEmpty v-else code="0 ITEMS" title="لیست علاقه‌مندی خالی است"><NuxtLink to="/shop" class="v-btn v-btn-volt">مرور کالاها</NuxtLink></VEmpty>
    </ClientOnly>
  </VAccount>
</template>
