<script setup lang="ts">
useHead({ title: 'نشان‌شده‌ها — مینو' })
const wish = useWishlist()
</script>

<template>
  <MAccount title="نشان‌شده‌ها">
    <ClientOnly>
      <div v-if="wish.items.value.length" class="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4"><MCard v-for="p in wish.items.value" :key="p.id" :product="p" /></div>
      <MEmpty v-else title="فهرستت خالی است." text="روی دایره کنار نام هر کالا بزن تا اینجا بماند."><NuxtLink to="/shop" class="m-btn m-btn-fill">دیدن کالاها ←</NuxtLink></MEmpty>
    </ClientOnly>
  </MAccount>
</template>
