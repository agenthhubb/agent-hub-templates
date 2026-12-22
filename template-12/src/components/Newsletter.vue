<script setup lang="ts">
import { ref } from 'vue'

const done = ref(false)
</script>

<template>
  <section class="ticket rounded-[2rem] bg-gradient-to-l from-primary to-deep px-6 py-10 text-center text-white">
    <h2 class="text-2xl font-black">کد تخفیف اولین خرید</h2>
    <p class="mt-2 text-sm text-white/80">ایمیل یا موبایلت را بده تا کد ۱۰٪ تخفیف برات بفرستیم.</p>
    <form v-if="!done" class="mx-auto mt-6 flex max-w-md gap-2 rounded-full bg-white p-1.5" @submit.prevent="done = true"><input required class="min-w-0 flex-1 bg-transparent px-4 text-sm text-zinc-900 outline-none" placeholder="ایمیل یا شماره موبایل" aria-label="ایمیل یا شماره موبایل"><button class="btn btn-primary h-10">عضویت</button></form>
    <p v-else class="mt-6 font-black">کد YALDA مال شماست!</p>
  </section>
</template>
