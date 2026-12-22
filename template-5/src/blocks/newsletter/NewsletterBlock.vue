<script setup lang="ts">
import { RichText, toLatinDigits } from '@templates/core'
import { ref, useId } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { NewsletterProps } from '.'

defineProps<NewsletterProps>()
const uid = useId()
const address = ref('')
const error = ref('')
const done = ref(false)

function submit() {
  error.value = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(address.value.trim()) ? '' : 'ایمیل معتبر نیست.'
  if (error.value) return
  // A real store adds the address to its mailing list here.
  done.value = true
  address.value = ''
}
</script>

<template>
  <section class="page-container">
    <div class="rounded-panel bg-mist p-6 ring-1 ring-line sm:p-9 xl:px-14 xl:py-11">
      <RichText as="h2" :text="title" class="newsletter-title text-[19px] font-black text-heading [--emphasis:var(--theme-primary)] md:text-[22px]" />
      <p class="mt-1 text-[14px] text-ink/75 md:text-[17px]">{{ subtitle }}</p>

      <form class="mt-6 flex flex-col gap-3 sm:flex-row md:mt-8 lg:max-w-[70%]" novalidate @submit.prevent="submit">
        <label :for="`${uid}-email`" class="sr-only">ایمیل</label>
        <input
          :id="`${uid}-email`"
          v-model="address"
          type="email"
          dir="ltr"
          class="field-control h-[52px] min-h-0 flex-1 text-right placeholder:text-right"
          :placeholder="placeholder"
          autocomplete="email"
          :aria-invalid="error ? 'true' : undefined"
          :aria-describedby="error ? `${uid}-err` : done ? `${uid}-ok` : undefined"
          @input="done = false"
        />
        <button type="submit" class="h-[52px] shrink-0 rounded-control bg-primary px-10 text-[14px] font-bold text-on-primary shadow-glow transition hover:brightness-110 sm:w-[170px]">{{ submitLabel }}</button>
      </form>
      <p v-if="error" :id="`${uid}-err`" class="mt-2 text-[12px] text-[#e0243e]">{{ error }}</p>
      <p v-else-if="done" :id="`${uid}-ok`" class="mt-2 flex items-center gap-2 text-[13px] font-medium text-heading" role="status"><AppIcon name="check" :size="16" /> {{ successMessage }}</p>

      <p class="mt-5 text-[13px] leading-[2.2] text-ink-muted md:text-[14px]">{{ text }}</p>
      <div class="mt-6 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:gap-14">
        <a :href="`tel:${toLatinDigits(phone).replace(/[^\d+]/g, '')}`" class="flex items-center gap-3 text-[15px] font-bold md:text-[17px]">
          <span class="grid size-11 place-items-center rounded-full bg-mint text-primary md:size-12"><AppIcon name="phone-solid" :size="20" /></span>
          <span dir="ltr">{{ phone }}</span>
        </a>
        <a :href="`mailto:${email}`" class="flex items-center gap-3 text-[15px] font-bold md:text-[17px]">
          <span class="grid size-11 place-items-center rounded-full bg-mint text-primary md:size-12"><AppIcon name="mail-solid" :size="20" /></span>
          <span dir="ltr">{{ email }}</span>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.newsletter-title :deep(.rich-strong) {
  position: relative;
  padding: 0 0.3em;
  background: linear-gradient(100deg, transparent 4%, color-mix(in srgb, var(--color-primary) 14%, transparent) 4% 96%, transparent 96%);
}
</style>
