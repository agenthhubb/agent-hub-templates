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
    <div class="topo-lines relative overflow-hidden rounded-panel bg-accent px-6 py-7 text-white md:px-10 md:py-9 lg:flex lg:items-center lg:gap-10" style="background-position: left -120px center">
      <RichText as="h2" :text="title" class="text-[15px] leading-[2] font-black md:text-[18px] lg:flex-1" :style="{ '--emphasis': emphasis }" />
      <div class="mt-5 lg:mt-0 lg:w-[46%]">
        <form v-if="!done" class="flex gap-2.5" novalidate @submit.prevent="submit">
          <label :for="`${uid}-phone`" class="sr-only">شمارهٔ موبایل</label>
          <input
            :id="`${uid}-phone`"
            v-model="phone"
            dir="ltr"
            inputmode="tel"
            autocomplete="tel"
            class="h-[52px] min-w-0 flex-1 rounded-control bg-white/10 px-4 text-left text-[15px] text-white outline-2 outline-transparent ring-1 ring-white/15 transition placeholder:text-white/45 focus:bg-white/15 focus:outline-white/60"
            :placeholder="placeholder"
            :aria-invalid="error ? 'true' : undefined"
            :aria-describedby="error ? `${uid}-err` : undefined"
          />
          <button type="submit" class="h-[52px] shrink-0 rounded-control bg-on-accent px-8 text-[14px] font-bold text-accent transition hover:opacity-90 md:px-12">{{ submitLabel }}</button>
        </form>
        <p v-else class="flex items-center gap-2 text-[14px] font-medium" role="status"><AppIcon name="check" :size="20" /> {{ successMessage }}</p>
        <p v-if="error" :id="`${uid}-err`" class="mt-2 text-[12px] text-[#ff9aa8]">{{ error }}</p>
      </div>
    </div>
  </section>
</template>
