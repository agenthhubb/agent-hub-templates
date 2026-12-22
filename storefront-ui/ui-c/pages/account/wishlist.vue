<script setup lang="ts">
useHead({ title: 'علاقه‌مندی‌ها | پرتو' })
const wish = useWishlist()
</script>

<template>
  <PAccount title="علاقه‌مندی‌ها">
    <ClientOnly>
      <div v-if="wish.items.value.length" class="grid grid-cols-2 gap-3 md:grid-cols-3"><PCard v-for="p in wish.items.value" :key="p.id" :product="p" /></div>
      <PEmpty v-else title="هنوز چیزی را نپسندیدی" text="روی قلب هر کالا بزن تا اینجا ذخیره شود." emoji="💜"><NuxtLink to="/shop" class="p-btn p-btn-main">گشتن در فروشگاه</NuxtLink></PEmpty>
    </ClientOnly>
  </PAccount>
</template>
