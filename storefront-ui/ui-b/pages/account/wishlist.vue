<script setup lang="ts">
useHead({ title: 'ذخیره‌شده‌ها | زیگ' })
const wish = useWishlist()
</script>

<template>
  <AccountFrame>
    <ClientOnly>
      <ZEmpty v-if="!wish.items.value.length" title="هنوز چیزی ذخیره نکرده‌ای" text="روی قلب هر کالا بزن تا اینجا بماند." mark="♡">
        <NuxtLink to="/shop" class="z-btn z-btn-ink">گشتن در فروشگاه</NuxtLink>
      </ZEmpty>
      <div v-else class="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
        <ZCard v-for="p in wish.items.value" :key="p.id" :product="p" />
      </div>
    </ClientOnly>
  </AccountFrame>
</template>
