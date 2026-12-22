<script setup lang="ts">
import { isIranMobile, RichText, useCurrentProduct } from '@templates/core'
import { ref, useId, watch } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { StockNotifyProps } from '.'

defineProps<StockNotifyProps>()
const uid = useId()
const product = useCurrentProduct()
const phone = ref('')
const error = ref('')
const done = ref(false)
watch(() => product.value?.id, () => (done.value = false))

function submit() {
  error.value = isIranMobile(phone.value) ? '' : 'شمارهٔ موبایل معتبر نیست.'
  if (error.value) return
  // A real store saves { productId, phone } and texts the customer later.
  done.value = true
  phone.value = ''
}
</script>

<template>
  <section class="page-container">
    <div class="relative isolate overflow-hidden rounded-panel bg-mint px-5 py-6 md:px-10 md:py-8 lg:flex lg:items-center lg:gap-10">
      <span class="absolute top-1/2 -left-16 -z-10 aspect-square w-64 -translate-y-1/2 rounded-full bg-mint-deep/70" aria-hidden="true" />
      <span class="hidden size-14 shrink-0 place-items-center rounded-full bg-surface text-primary shadow-soft md:grid" aria-hidden="true"><AppIcon name="bell" :size="28" /></span>
      <RichText as="h2" :text="title" class="text-[15px] leading-[2] font-black text-heading md:text-[18px] lg:flex-1" :style="{ '--emphasis': emphasis || 'var(--theme-primary)' }" />
      <div class="mt-5 lg:mt-0 lg:w-[44%]">
        <form v-if="!done" class="flex gap-2.5" novalidate @submit.prevent="submit">
          <label :for="`${uid}-phone`" class="sr-only">شمارهٔ موبایل</label>
          <input
            :id="`${uid}-phone`"
            v-model="phone"
            dir="ltr"
            type="tel"
            inputmode="tel"
            autocomplete="tel"
            class="field-control h-[52px] min-h-0 min-w-0 flex-1 text-left"
            :placeholder="placeholder"
            :aria-invalid="error ? 'true' : undefined"
            :aria-describedby="error ? `${uid}-err` : undefined"
          />
          <button type="submit" class="h-[52px] shrink-0 rounded-control bg-primary px-8 text-[14px] font-bold text-on-primary shadow-glow transition hover:brightness-110 md:px-12">{{ submitLabel }}</button>
        </form>
        <p v-else class="flex items-center gap-2 text-[14px] font-medium text-heading" role="status"><AppIcon name="check-circle" :size="22" class="text-primary" /> {{ successMessage }}</p>
        <p v-if="error" :id="`${uid}-err`" class="mt-2 text-[12px] font-medium text-[#e0243e]">{{ error }}</p>
      </div>
    </div>
  </section>
</template>
