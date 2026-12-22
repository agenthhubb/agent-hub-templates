<script setup lang="ts">
import { ref } from 'vue'
import { Gift } from 'lucide-vue-next'

const prizes = ['۵٪ تخفیف', '۱۰٪ تخفیف', 'ارسال رایگان', '۲۰۰ هزار تومان اعتبار']
const won = ref<string | null>(null)
const shaking = ref(false)
function open() {
  shaking.value = true
  setTimeout(() => {
    shaking.value = false
    won.value = prizes[Math.floor(Math.random() * prizes.length)]!
  }, 700)
}
</script>

<template>
  <section class="card flex flex-col items-center gap-6 bg-tint-a p-8 text-center text-zinc-900 md:flex-row md:text-right">
    <button class="sticker grid size-28 shrink-0 place-items-center rounded-3xl bg-hot text-white transition hover:-rotate-6" :class="shaking && 'shake'" :disabled="!!won" aria-label="باز کردن جعبه شانس" @click="open"><Gift class="size-14" /></button>
    <div class="flex-1">
      <h2 class="text-2xl font-black">جعبه شانس پیکو</h2>
      <p v-if="!won" class="mt-2 text-sm leading-7 opacity-75">روی جعبه بزن و جایزه‌ات رو ببین. هر روز یک‌بار!</p>
      <p v-else class="mt-2 text-lg font-black">تبریک! <span class="text-primary">{{ won }}</span> برنده شدی. کد: <span dir="ltr">YALDA</span></p>
    </div>
    <RouterLink to="/shop" class="btn btn-primary h-12 px-6">بریم خرید</RouterLink>
  </section>
</template>

<style scoped>
.shake { animation: shake .7s; }
@keyframes shake { 20%, 60% { transform: rotate(-12deg); } 40%, 80% { transform: rotate(12deg); } }
</style>
