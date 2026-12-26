<script setup lang="ts">
import AppIcon from '@/components/ui/AppIcon.vue'
import ScreenTop from './ScreenTop.vue'

const sources = [['globe', 'shop.example/help', 'لینک سایت', '۴۸ صفحه', 'آماده'], ['form', 'راهنمای-ارسال.pdf', 'فایل', '۱۲ صفحه', 'آماده'], ['bag', 'کاتالوگ پاییز', 'فروشگاه', '۱٬۲۴۰ کالا', 'آماده'], ['flow', 'نقشهٔ سایت', 'خزنده', '۳۱۵ صفحه', 'در حال خواندن']]
</script>

<template>
  <div class="flex flex-col gap-2.5 px-[92px] py-4">
    <ScreenTop />
    <div class="flex items-center gap-3 rounded-md bg-white p-3 shadow-sm"><AppIcon name="bot" :size="20" class="text-primary" /><p><b class="block text-xs">ربات پاسخ‌گو</b><span class="text-[10px] text-black/55">منبع‌ها را اضافه کنید؛ ربات فقط از روی همان‌ها جواب می‌دهد.</span></p></div>
    <div class="grid gap-2 rounded-md bg-white p-4 shadow-sm">
      <p v-for="([title, text, on], i) in ([['ربات روشن باشد', 'به همهٔ گفتگوهای تازه، اول ربات پاسخ می‌دهد.', true], ['انتقال به انسان', 'اگر ربات مطمئن نباشد گفتگو را به اپراتور می‌سپارد.', true], ['پاسخ در ساعت بسته', 'شب‌ها و روزهای تعطیل هم جواب بده.', false]] as const)" :key="title" class="flex items-center justify-between py-1" :class="i > 0 && 'border-t border-black/5 pt-2.5'">
        <span><b class="block text-[11px]">{{ title }}</b><span class="text-[9.5px] text-black/50">{{ text }}</span></span>
        <i class="flex h-4 w-8 items-center rounded-full p-0.5" :class="on ? 'justify-end bg-primary' : 'bg-black/15'"><i class="size-3 rounded-full bg-white" /></i>
      </p>
    </div>
    <div class="flex-1 rounded-t-md bg-white p-4 shadow-sm">
      <p class="mb-3 flex gap-5 border-b border-black/6 text-[11px]"><b class="border-b-2 border-primary pb-2 text-primary">منبع‌های دانش</b><span class="text-black/50">لحن و شخصیت</span><span class="text-black/50">آزمایش ربات</span></p>
      <div class="flex items-center gap-2 rounded bg-[#eef0f4] p-2 text-[10px] font-bold"><span class="flex items-center gap-1 rounded bg-white px-2 py-1"><AppIcon name="form" :size="12" />فایل</span><span class="flex items-center gap-1 rounded bg-white px-2 py-1"><AppIcon name="globe" :size="12" />لینک</span><span class="flex items-center gap-1 rounded bg-[#4a4f5c] px-2 py-1 text-white"><AppIcon name="flow" :size="12" />نقشهٔ سایت</span><span class="ms-auto flex items-center gap-1 rounded bg-primary px-3 py-1 text-on-primary"><AppIcon name="plus" :size="12" />منبع تازه</span></div>
      <div v-for="([icon, name, kind, size, state], i) in sources" :key="name" class="grid grid-cols-[1.7fr_.8fr_.8fr_1fr] items-center border-b border-black/5 py-[11px] text-[10.5px]" :style="{ animation: `t15-rise .4s ${0.1 + i * 0.12}s both` }"><b class="flex items-center gap-2"><i class="grid size-6 place-items-center rounded bg-primary/8 text-primary"><AppIcon :name="icon!" :size="13" /></i>{{ name }}</b><span class="text-black/50">{{ kind }}</span><span class="text-black/50">{{ size }}</span><span class="w-fit rounded-full px-2 text-[9.5px] font-bold" :class="i < 3 ? 'bg-[#e5f6ec] text-[#1f8a55]' : 'bg-[#fdf0dc] text-[#b8741a]'">{{ state }}</span></div>
    </div>
  </div>
</template>
