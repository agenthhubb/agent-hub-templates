<script setup lang="ts">
import { computed, ref } from 'vue'
import { X, Plus } from 'lucide-vue-next'
import { COMPARE_LIMIT, fa, getBrand, products, toman, useCart, useCompare, useHead, type Product } from '@templates/storefront'
import ZCrumbs from '@/components/ZCrumbs.vue'
import ZEmpty from '@/components/ZEmpty.vue'
import ZSheet from '@/components/ZSheet.vue'
import ZSwitch from '@/components/ZSwitch.vue'

useHead({ title: 'مقایسه | زیگ' })
const compare = useCompare()
const cart = useCart()
const pick = ref(false)
const keys = computed(() => [...new Set(compare.items.value.flatMap((p) => p.features.map((f) => f[0])))])
const diffOnly = ref(false)
const shownKeys = computed(() => (diffOnly.value ? keys.value.filter((k) => new Set(compare.items.value.map((p) => p.features.find((f) => f[0] === k)?.[1])).size > 1) : keys.value))
</script>

<template>
  <div class="wrap">
    <ZCrumbs :items="[{ label: 'مقایسه' }]" />
    <div class="flex flex-wrap items-end justify-between gap-4 pb-8">
      <h1 class="text-4xl font-black tracking-tight md:text-6xl">مقایسه</h1>
      <ZSwitch v-if="compare.items.value.length > 1" v-model="diffOnly" label="فقط تفاوت‌ها" />
    </div>
    <ZEmpty v-if="!compare.items.value.length" title="چیزی برای مقایسه نیست" :text="`تا ${fa(COMPARE_LIMIT)} کالا را با دکمه مقایسه روی کارت‌ها اضافه کن.`" mark="⇄">
      <button class="z-btn z-btn-ink" @click="pick = true">انتخاب کالا</button>
    </ZEmpty>
    <div v-else class="no-scrollbar overflow-x-auto">
      <div class="grid min-w-[760px] gap-3" :style="{ gridTemplateColumns: `180px repeat(${COMPARE_LIMIT}, minmax(0,1fr))` }">
        <div class="flex items-end pb-4"><button class="text-sm font-bold text-muted underline underline-offset-4" @click="compare.clear()">پاک کردن همه</button></div>
        <div v-for="p in compare.items.value" :key="p.id" class="relative">
          <button class="absolute left-2 top-2 z-10 z-icon size-8 bg-card" aria-label="حذف" @click="compare.toggle(p.id)"><X class="size-4" /></button>
          <img :src="p.image" :alt="p.title" class="aspect-square w-full rounded-[1.25rem] bg-soft object-cover">
          <p class="eyebrow mt-3">{{ getBrand(p.brand)?.en }}</p>
          <RouterLink :to="`/product/${p.slug}`" class="mt-1 line-clamp-2 text-sm font-black leading-6">{{ p.title }}</RouterLink>
          <p class="mt-2 font-black">{{ toman(p.price) }}</p>
          <button class="z-btn z-btn-ink mt-3 h-10 w-full text-xs" @click="cart.add(p.id)">افزودن به سبد</button>
        </div>
        <button v-for="n in COMPARE_LIMIT - compare.items.value.length" :key="'e' + n" class="grid aspect-square place-items-center rounded-[1.25rem] border-2 border-dashed border-line text-muted hover:border-ink hover:text-ink" @click="pick = true"><Plus class="size-7" /></button>

        <template v-for="row in [{ k: 'امتیاز', v: (p: Product) => fa(p.rating) }, { k: 'تعداد نظر', v: (p: Product) => fa(p.reviewCount) }]" :key="row.k">
          <div class="border-t border-line py-4 text-sm font-black">{{ row.k }}</div>
          <div v-for="p in compare.items.value" :key="p.id" class="border-t border-line py-4 text-sm">{{ row.v(p) }}</div>
          <div v-for="n in COMPARE_LIMIT - compare.items.value.length" :key="'r' + n" class="border-t border-line" />
        </template>
        <template v-for="k in shownKeys" :key="k">
          <div class="border-t border-line py-4 text-sm font-black">{{ k }}</div>
          <div v-for="p in compare.items.value" :key="p.id" class="border-t border-line py-4 text-sm text-muted">{{ p.features.find((f) => f[0] === k)?.[1] ?? '—' }}</div>
          <div v-for="n in COMPARE_LIMIT - compare.items.value.length" :key="'k' + n" class="border-t border-line" />
        </template>
      </div>
    </div>
    <ZSheet v-model="pick" title="افزودن به مقایسه">
      <button v-for="p in products.filter((x) => !compare.has(x.id))" :key="p.id" class="flex w-full items-center gap-3 rounded-2xl p-2 text-right hover:bg-soft" @click="compare.toggle(p.id); pick = false">
        <img :src="p.image" alt="" class="size-12 rounded-xl object-cover"><span class="line-clamp-1 flex-1 text-sm font-bold">{{ p.title }}</span><Plus class="size-4" />
      </button>
    </ZSheet>
  </div>
</template>
