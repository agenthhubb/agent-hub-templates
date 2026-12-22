<script setup lang="ts">
import { isIranMobile, RichText } from '@templates/core'
import { nextTick, reactive, ref, useId } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import TailButton from '@/components/ui/TailButton.vue'
import type { ContactCtaProps } from '.'

defineProps<ContactCtaProps>()
const uid = useId()
const form = reactive({ name: '', phone: '', message: '' })
const errors = reactive<Partial<Record<keyof typeof form, string>>>({})
const sent = ref(false)
const formEl = ref<HTMLFormElement | null>(null)
const done = ref<HTMLElement | null>(null)

async function submit() {
  errors.name = form.name.trim().length < 3 ? 'نام و نام خانوادگی را بنویسید.' : undefined
  errors.phone = isIranMobile(form.phone) ? undefined : 'شمارهٔ موبایل معتبر نیست.'
  errors.message = form.message.trim().length < 8 ? 'پیام را کمی بیشتر توضیح دهید.' : undefined
  if (Object.values(errors).some(Boolean)) {
    await nextTick()
    formEl.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    return
  }
  // A real store sends this to its support inbox and the pharmacist calls back.
  sent.value = true
  Object.assign(form, { name: '', phone: '', message: '' })
  await nextTick()
  done.value?.focus()
}
const inv = (k: keyof typeof form) => (errors[k] ? 'true' : undefined)
const desc = (k: keyof typeof form) => (errors[k] ? `${uid}-${k}-e` : undefined)
</script>

<template>
  <section class="page-container">
    <div class="relative isolate grid overflow-hidden rounded-hero bg-mint p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-center lg:gap-10 lg:p-12 xl:p-14">
      <span class="absolute top-1/2 -left-[10%] -z-10 hidden aspect-square w-[44%] -translate-y-1/2 rounded-full bg-mint-deep lg:block" aria-hidden="true" />

      <div>
        <RichText as="h2" :text="title" class="text-[19px] leading-[1.7] font-black text-heading md:text-[24px] xl:text-[26px]" :style="{ '--emphasis': emphasis || 'var(--theme-primary)' }" />
        <p class="mt-2.5 max-w-[34em] text-[13.5px] leading-[2.05] text-ink/75 md:text-[14.5px]">{{ text }}</p>

        <div class="mt-6 lg:mt-8">
          <form v-if="!sent" ref="formEl" class="grid gap-3 rounded-panel bg-surface p-4 shadow-card sm:grid-cols-2 sm:p-6" novalidate @submit.prevent="submit">
            <div>
              <label :for="`${uid}-name`" class="sr-only">نام و نام خانوادگی</label>
              <input :id="`${uid}-name`" v-model="form.name" class="field-control" placeholder="نام و نام خانوادگی" autocomplete="name" :aria-invalid="inv('name')" :aria-describedby="desc('name')" />
              <p v-if="errors.name" :id="`${uid}-name-e`" class="mt-1 text-[11.5px] text-[#e0243e]">{{ errors.name }}</p>
            </div>
            <div>
              <label :for="`${uid}-phone`" class="sr-only">شمارهٔ موبایل</label>
              <input
                :id="`${uid}-phone`"
                v-model="form.phone"
                type="tel"
                dir="ltr"
                inputmode="tel"
                class="field-control text-right placeholder:text-right"
                placeholder="شمارهٔ موبایل"
                autocomplete="tel"
                :aria-invalid="inv('phone')"
                :aria-describedby="desc('phone')"
              />
              <p v-if="errors.phone" :id="`${uid}-phone-e`" class="mt-1 text-[11.5px] text-[#e0243e]">{{ errors.phone }}</p>
            </div>
            <div class="sm:col-span-2">
              <label :for="`${uid}-message`" class="sr-only">پیام</label>
              <textarea :id="`${uid}-message`" v-model="form.message" rows="3" class="field-control resize-none" placeholder="پیام یا سؤال شما" :aria-invalid="inv('message')" :aria-describedby="desc('message')" />
              <p v-if="errors.message" :id="`${uid}-message-e`" class="mt-1 text-[11.5px] text-[#e0243e]">{{ errors.message }}</p>
            </div>
            <div class="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
              <p class="flex items-center gap-1.5 text-[12px] text-ink-muted"><AppIcon name="clock" :size="16" class="text-primary" /> پاسخ‌گویی هر روز ۸ صبح تا ۱۲ شب</p>
              <TailButton :label="submitLabel" type="submit" />
            </div>
          </form>
          <div v-else ref="done" tabindex="-1" class="rounded-panel bg-surface p-8 text-center shadow-card outline-none" role="status">
            <span class="mx-auto grid size-14 place-items-center rounded-full bg-mint text-primary ring-8 ring-mint-line/50"><AppIcon name="check" :size="28" /></span>
            <p class="mt-5 text-[14px] leading-[2]">{{ successMessage }}</p>
            <button type="button" class="mt-3 text-[13px] font-bold text-primary underline-offset-4 hover:underline" @click="sent = false">ارسال پیام دیگر</button>
          </div>
        </div>
      </div>

      <img v-if="image" :src="image" alt="" loading="lazy" class="animate-float mx-auto hidden w-[min(300px,72%)] lg:block" />
    </div>
  </section>
</template>
