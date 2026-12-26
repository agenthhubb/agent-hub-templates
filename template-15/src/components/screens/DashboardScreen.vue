<script setup lang="ts">
import AppIcon from '@/components/ui/AppIcon.vue'
import FaceDot from './FaceDot.vue'
import ScreenTop from './ScreenTop.vue'

const facts = [['check', 'گفتگوهای امروز', '۱۸۴'], ['badge', 'حل‌شده', '۱۶۹'], ['clock', 'اولین پاسخ', '۲۲ ثانیه']]
const chats = [['سارا نیک‌روش', 'ممنون، بسته سالم رسید'], ['پیمان صدر', 'می‌شود آدرس را عوض کنم؟'], ['لیلا آذر', 'فاکتور رسمی هم می‌دهید؟'], ['امید فرخی', 'رنگ آبی کی موجود می‌شود؟']]
const scores = [['میانگین امتیاز', '۴٫۷ از ۵'], ['رأی‌های این ماه', '۳۲۶'], ['پیشنهاد به دیگران', '۹۱٪']]
const days = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج']
</script>

<template>
  <div class="flex flex-col gap-2.5 px-[92px] py-4">
    <ScreenTop />
    <div class="flex items-center gap-3 rounded-md bg-white p-3 shadow-sm">
      <AppIcon name="sparkles" :size="18" class="text-primary" />
      <p><b class="block text-xs">صبح بخیر آرش</b><span class="text-[10px] text-black/55">از دیروز تا حالا ۲۶ گفتگوی تازه رسیده؛ همیار ۱۹ تا را جواب داده است.</span></p>
      <span class="ms-auto flex items-center gap-1 text-[10px] font-bold text-primary"><AppIcon name="play-circle" :size="13" />گردش سریع</span>
    </div>
    <div class="flex-1 rounded-t-md bg-white p-4 shadow-sm">
      <div class="grid h-[158px] grid-cols-[230px_1fr] gap-3 rounded-md bg-primary p-2.5 text-on-primary">
        <div class="flex flex-col p-2">
          <div class="flex items-center gap-3"><div class="relative"><FaceDot :tone="1" class="size-12 rounded-lg!" /><i class="absolute -end-1 -top-1 size-2.5 rounded-full bg-[#53d28c] ring-2 ring-primary" /></div><p><b class="block text-xs">آرش کامیاب</b><span class="text-[9.5px] opacity-75" dir="ltr">arash@nogap.example</span></p></div>
          <div class="mt-auto flex items-center justify-between border-t border-white/20 pt-3 text-[10px]"><span class="flex items-center gap-1"><AppIcon name="clock" :size="12" />زمان کار امروز</span><b class="rounded-full bg-white px-2 text-primary">۵ ساعت و ۱۲ دقیقه</b></div>
        </div>
        <div class="grid grid-cols-[1fr_1.15fr] gap-3 rounded bg-white p-3 text-[#1c1c22]">
          <div class="flex flex-col justify-between"><b class="text-primary">آمار امروز</b><p v-for="[icon, label, value] in facts" :key="label" class="flex items-center gap-1.5 text-[10px] whitespace-nowrap"><AppIcon :name="icon!" :size="12" />{{ label }}<b class="ms-auto rounded-full border border-black/8 px-2">{{ value }}</b></p></div>
          <div class="relative flex flex-col">
            <svg viewBox="0 0 220 100" class="w-full flex-1 overflow-visible" preserveAspectRatio="none"><path d="M0 20h220M0 45h220M0 70h220M0 95h220" stroke="#00000010" /><path pathLength="1" d="M8 84 42 78 76 38 110 56 144 30 178 46 212 14" fill="none" class="stroke-primary" stroke-width="2" stroke-dasharray="1" style="animation: t15-draw 1.4s ease-out both" vector-effect="non-scaling-stroke" /></svg>
            <span class="absolute start-[56%] top-[4%] rounded bg-[#131826] px-1.5 text-[9px] text-white">۱۸۴ پیام</span>
            <p class="flex flex-row-reverse justify-between px-0.5 text-[9px] text-black/50"><span v-for="d in days" :key="d">{{ d }}</span></p>
          </div>
        </div>
      </div>
      <div class="mt-3 grid grid-cols-2 gap-3">
        <div class="flex items-center justify-between rounded-md bg-[#eef0f4] p-3">
          <div><b class="text-primary">طرح شما</b><p class="mt-2 flex items-center gap-2 rounded bg-white px-3 py-2 text-xs font-bold"><AppIcon name="crown" :size="16" class="text-[#e8962e]" />حرفه‌ای</p></div>
          <svg viewBox="0 0 60 60" class="size-16"><circle cx="30" cy="30" r="23" fill="none" stroke="#fff" stroke-width="6" /><circle cx="30" cy="30" r="23" fill="none" class="stroke-primary" stroke-width="6" stroke-linecap="round" pathLength="100" stroke-dasharray="68 100" transform="rotate(-90 30 30)" /><text x="30" y="34" text-anchor="middle" font-size="11" font-weight="800">۲۱ روز</text></svg>
        </div>
        <div class="grid gap-2"><p v-for="[icon, label, n] in [['globe', 'سایت‌های متصل', '۴'], ['users', 'واحدهای پاسخ‌گویی', '۶']]" :key="label" class="flex items-center gap-2 rounded-md border border-black/6 px-3 text-xs font-bold text-primary"><AppIcon :name="icon!" :size="14" class="text-black/50" />{{ label }}<span class="ms-auto rounded border border-black/8 px-2 text-black">{{ n }}</span></p></div>
        <div class="rounded-md border border-black/6 p-3"><b class="text-primary">آخرین گفتگوها</b><p v-for="([who, text], i) in chats" :key="who" class="flex h-[30px] items-center gap-2 border-t border-black/5 text-[10px]" :class="i === 0 && 'mt-2'"><FaceDot :tone="i" class="size-5" /><b>{{ who }}</b><span class="truncate text-black/50">{{ text }}</span></p></div>
        <div class="rounded-md border border-black/6 p-3"><b class="text-primary">رضایت مشتریان</b><p v-for="([label, value], i) in scores" :key="label" class="flex h-[30px] items-center justify-between border-t border-black/5 text-[10px]" :class="i === 0 && 'mt-2'">{{ label }}<b>{{ value }}</b></p><p class="flex h-2 gap-0.5 overflow-hidden rounded-full"><i class="w-[78%] bg-[#46b979]" /><i class="w-[15%] bg-[#f0b84a]" /><i class="flex-1 bg-[#e2606b]" /></p></div>
      </div>
    </div>
  </div>
</template>
