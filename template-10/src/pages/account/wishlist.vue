<script setup lang="ts">
import { useHead, useWishlist } from '@templates/storefront'
import MAccount from '@/components/MAccount.vue'
import MCard from '@/components/MCard.vue'
import MEmpty from '@/components/MEmpty.vue'

useHead({ title: 'نشان‌شده‌ها — مینو' })
const wish = useWishlist()
</script>

<template>
  <MAccount title="نشان‌شده‌ها">
    <div v-if="wish.items.value.length" class="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4"><MCard v-for="p in wish.items.value" :key="p.id" :product="p" /></div>
    <MEmpty v-else title="فهرستت خالی است." text="روی دایره کنار نام هر کالا بزن تا اینجا بماند."><RouterLink to="/shop" class="m-btn m-btn-fill">دیدن کالاها ←</RouterLink></MEmpty>
  </MAccount>
</template>
