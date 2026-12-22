<script setup lang="ts">
import { computed, ref } from 'vue'
import { filterProducts } from '@templates/storefront'
import ZCard from '@/components/ZCard.vue'
import ZTitle from '@/components/ZTitle.vue'

const tabs = [
  { key: 'new', label: 'تازه‌ها', list: () => filterProducts({ sort: 'newest' }) },
  { key: 'best', label: 'پرفروش', list: () => filterProducts({ sort: 'bestseller' }) },
  { key: 'sale', label: 'حراج', list: () => filterProducts({ discounted: true, sort: 'discount' }) },
  { key: 'top', label: 'محبوب', list: () => filterProducts({ sort: 'rating' }) },
]
const tab = ref('new')
const list = computed(() => tabs.find((t) => t.key === tab.value)!.list().slice(0, 8))
</script>

<template>
  <section>
    <ZTitle index="۰۲" eyebrow="انتخاب سردبیر" title="این هفته چی بخریم؟">
      <template #end>
        <div class="no-scrollbar flex gap-1 overflow-x-auto rounded-full bg-soft p-1">
          <button v-for="t in tabs" :key="t.key" class="h-9 shrink-0 rounded-full px-4 text-sm font-bold transition" :class="tab === t.key ? 'bg-ink text-page' : 'text-muted'" @click="tab = t.key">{{ t.label }}</button>
        </div>
      </template>
    </ZTitle>
    <TransitionGroup tag="div" name="fade" class="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
      <ZCard v-for="p in list" :key="tab + p.id" :product="p" />
    </TransitionGroup>
    <div class="mt-10 text-center"><RouterLink to="/shop" class="z-btn z-btn-line">مشاهده همه کالاها</RouterLink></div>
  </section>
</template>
