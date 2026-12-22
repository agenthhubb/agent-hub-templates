<script setup lang="ts">
import { formatNumber, formatPrice, SmartLink, useCatalog } from '@templates/core'
import { computed, ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import { useShop } from '@/composables/useShop'
import type { CompareTableProps } from '.'

defineProps<CompareTableProps>()
const catalog = useCatalog()
const shop = useShop()
const picker = ref('')

const products = computed(() => shop.compareIds.value.map((id) => catalog.value.products.find((p) => p.id === id)).filter((p) => !!p))
const candidates = computed(() => {
  const cats = new Set(products.value.map((p) => p!.categoryId))
  return catalog.value.products
    .filter((p) => !shop.isCompared(p.id))
    .sort((a, b) => Number(cats.has(b.categoryId)) - Number(cats.has(a.categoryId)))
})
const rows = computed(() => {
  const labels: string[] = []
  for (const p of products.value) for (const s of p!.specs ?? []) if (!labels.includes(s.label)) labels.push(s.label)
  return labels.map((label) => ({ label, values: products.value.map((p) => p!.specs?.find((s) => s.label === label)?.value ?? '—') }))
})
const brandName = (id?: string) => catalog.value.brands.find((b) => b.id === id)?.name ?? '—'
const categoryTitle = (id: string) => catalog.value.categories.find((c) => c.id === id)?.title ?? '—'
function add() {
  if (picker.value) shop.toggleCompare(picker.value)
  picker.value = ''
}
</script>

<template>
  <section class="page-container">
    <EmptyState v-if="!products.length" icon="compare" :title="emptyTitle" :text="emptyText" :action="emptyAction" />
    <template v-else>
      <div class="flex flex-wrap items-center justify-between gap-4">
        <SectionTitle :title="title" size="md" />
        <div class="flex flex-wrap items-center gap-2">
          <label v-if="products.length < shop.compareLimit" class="flex items-center gap-2">
            <span class="sr-only">افزودن محصول به مقایسه</span>
            <select v-model="picker" class="h-11 max-w-[260px] rounded-full bg-mint px-4 text-[13px] font-semibold text-badge outline-2 outline-transparent focus-visible:outline-primary" @change="add">
              <option value="">+ افزودن محصول به مقایسه</option>
              <option v-for="p in candidates" :key="p.id" :value="p.id">{{ p.title }}</option>
            </select>
          </label>
          <button type="button" class="h-11 rounded-full px-4 text-[13px] font-bold text-primary transition hover:bg-mint" @click="shop.clearCompare()">حذف همه</button>
        </div>
      </div>

      <div class="scrollbar-none bleed-x mt-6 overflow-x-auto md:mx-0 md:px-0">
        <table class="w-full min-w-[640px] table-fixed border-separate border-spacing-0 overflow-hidden rounded-panel bg-surface text-[13px] shadow-soft ring-1 ring-line/60 md:text-[14px]">
          <caption class="sr-only">{{ title }}</caption>
          <colgroup><col class="w-[150px] md:w-[190px]" /><col v-for="p in products" :key="p!.id" /></colgroup>
          <thead>
            <tr>
              <th scope="col" class="p-4 text-start align-bottom text-[12px] font-medium text-ink-muted">{{ formatPrice(products.length) }} از {{ formatPrice(shop.compareLimit) }} محصول</th>
              <th v-for="p in products" :key="p!.id" scope="col" class="border-s border-line p-4 align-top font-normal">
                <div class="relative">
                  <button type="button" class="absolute -top-1 -left-1 grid size-8 place-items-center rounded-full bg-mist text-ink-muted transition hover:bg-mint hover:text-danger" :aria-label="`حذف ${p!.title} از مقایسه`" @click="shop.toggleCompare(p!.id)"><AppIcon name="close" :size="16" /></button>
                  <SmartLink :to="`/product/${p!.slug}`" class="block">
                    <span class="relative mx-auto block aspect-square w-[70%] max-w-[150px]"><img :src="p!.images[0]" :alt="p!.title" class="absolute inset-0 size-full object-contain" /></span>
                    <span class="mt-3 line-clamp-2 block text-[13px] leading-[1.8] font-bold text-heading transition-colors hover:text-primary">{{ p!.title }}</span>
                  </SmartLink>
                  <p class="mt-2 text-[14px] font-black text-heading">{{ p!.inStock ? `${formatPrice(p!.price)} تومان` : 'ناموجود' }}</p>
                  <button
                    v-if="p!.inStock"
                    type="button"
                    class="mt-3 flex h-10 w-full items-center justify-center gap-1.5 rounded-full text-[12px] font-bold transition"
                    :class="shop.inCart(p!.id) ? 'bg-mint text-badge' : 'bg-primary text-on-primary hover:brightness-95'"
                    @click="!shop.inCart(p!.id) && shop.setQuantity(p!.colors?.[0] ? `${p!.id}|${p!.colors[0].name}` : p!.id, 1)"
                  >
                    <AppIcon :name="shop.inCart(p!.id) ? 'check' : 'cart-plus'" :size="16" /> {{ shop.inCart(p!.id) ? 'در سبد شماست' : 'افزودن به سبد' }}
                  </button>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="bg-mist">
              <th scope="row" class="p-4 text-start font-medium text-ink-muted">امتیاز</th>
              <td v-for="p in products" :key="p!.id" class="border-s border-line p-4"><span class="inline-flex items-center gap-1 font-bold"><AppIcon name="star" :size="16" class="text-rating" /> {{ p!.rating ? formatNumber(p!.rating) : '—' }}</span></td>
            </tr>
            <tr>
              <th scope="row" class="p-4 text-start font-medium text-ink-muted">برند</th>
              <td v-for="p in products" :key="p!.id" class="border-s border-line p-4 font-medium">{{ brandName(p!.brandId) }}</td>
            </tr>
            <tr class="bg-mist">
              <th scope="row" class="p-4 text-start font-medium text-ink-muted">دسته‌بندی</th>
              <td v-for="p in products" :key="p!.id" class="border-s border-line p-4 font-medium">{{ categoryTitle(p!.categoryId) }}</td>
            </tr>
            <tr v-for="(row, i) in rows" :key="row.label" :class="i % 2 ? 'bg-mist' : ''">
              <th scope="row" class="p-4 text-start font-medium text-ink-muted">{{ row.label }}</th>
              <td v-for="(v, j) in row.values" :key="j" class="border-s border-line p-4 font-medium" dir="auto">{{ v }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>
  </section>
</template>
