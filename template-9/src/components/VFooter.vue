<script setup lang="ts">
import { ref } from 'vue'
import { Github, Send, Instagram, Youtube } from 'lucide-vue-next'
import { categories } from '@templates/storefront'
import VLogo from '@/components/VLogo.vue'

const email = ref('')
const done = ref(false)
</script>

<template>
  <footer class="mt-24 border-t border-edge bg-panel">
    <div class="shell grid gap-10 py-12 md:grid-cols-12">
      <div class="md:col-span-4">
        <VLogo />
        <p class="mt-4 max-w-sm text-sm leading-7 text-dim">ولت برای کسانی است که قبل از خرید، مشخصات را می‌خوانند. اطلاعات دقیق، مقایسه سریع و ضمانت اصالت.</p>
        <div class="mt-5 flex gap-2"><a v-for="(s, i) in [Github, Send, Instagram, Youtube]" :key="i" href="#" class="v-ico" aria-label="شبکه اجتماعی"><component :is="s" class="size-4" /></a></div>
      </div>
      <div v-for="col in [{ t: 'دسته‌ها', l: categories.slice(0, 5).map((c) => [`/shop?category=${c.slug}`, c.title]) }, { t: 'پشتیبانی', l: [['/faq', 'سوالات متداول'], ['/account/orders', 'پیگیری سفارش'], ['/contact', 'تماس'], ['/about', 'درباره ولت']] }]" :key="col.t" class="md:col-span-2">
        <p class="kicker mb-4">// {{ col.t }}</p>
        <ul class="space-y-2.5 text-sm"><li v-for="l in col.l" :key="l[1]"><RouterLink :to="l[0]" class="text-dim hover:text-volt">{{ l[1] }}</RouterLink></li></ul>
      </div>
      <div class="md:col-span-4">
        <p class="kicker mb-4">// changelog</p>
        <p class="mb-3 text-sm text-dim">هر جمعه: کالاهای تازه، افت قیمت‌ها و بررسی‌ها.</p>
        <form v-if="!done" class="flex gap-2" @submit.prevent="done = !!email"><input v-model="email" type="email" required dir="ltr" class="v-input" placeholder="you@domain.com" aria-label="ایمیل"><button class="v-btn v-btn-volt">عضویت</button></form>
        <p v-else class="mono text-sm text-ok">✓ SUBSCRIBED</p>
      </div>
    </div>
    <div class="border-t border-edge"><div class="shell mono flex flex-wrap justify-between gap-2 py-4 text-[11px] text-dim"><span>© 1405 VOLT — demo UI, fictional brands</span><span>build 4.2.0 · uptime 99.98%</span></div></div>
  </footer>
</template>
