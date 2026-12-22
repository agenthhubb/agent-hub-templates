<script setup lang="ts">
import { ref } from 'vue'
import { MessageCircle, X, Send, Phone } from 'lucide-vue-next'

const open = ref(false)
</script>

<template>
  <div class="fixed bottom-24 left-4 z-40 lg:bottom-6">
    <Transition name="pop">
      <div v-if="open" class="card absolute bottom-16 left-0 w-72 origin-bottom-left p-4 shadow-2xl">
        <p class="font-black">پشتیبانی ساتیا</p>
        <p class="mt-1 text-xs leading-6 text-muted">همه روزه ۹ تا ۲۴ پاسخگوی شما هستیم.</p>
        <a href="#" class="mt-3 flex items-center gap-2 rounded-xl bg-sunken p-3 text-sm font-semibold"><Send class="size-4 text-primary" />گفتگو در پیام‌رسان</a>
        <a href="#" class="mt-2 flex items-center gap-2 rounded-xl bg-sunken p-3 text-sm font-semibold"><Phone class="size-4 text-primary" />۰۲۱-۹۱۰۰۰۰۰۰</a>
      </div>
    </Transition>
    <button class="grid size-14 place-items-center rounded-2xl bg-primary text-white shadow-xl shadow-primary/30 transition hover:scale-105" :aria-label="open ? 'بستن پشتیبانی' : 'پشتیبانی'" @click="open = !open">
      <X v-if="open" class="size-6" /><MessageCircle v-else class="size-6" />
    </button>
  </div>
</template>
