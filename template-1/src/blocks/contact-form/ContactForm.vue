<script setup lang="ts">
import { isIranMobile, RichText, SmartLink } from '@templates/core'
import { reactive, ref } from 'vue'
import FormField from '@/components/form/FormField.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { ContactFormProps } from '.'

const props = defineProps<ContactFormProps>()
const form = reactive({ name: '', mobile: '', subject: props.subjects[0] ?? '', message: '' })
const errors = reactive<{ name?: string; mobile?: string; message?: string }>({})
const sent = ref(false)

function submit() {
  errors.name = form.name.trim().length < 2 ? 'نام خود را بنویسید.' : undefined
  errors.mobile = isIranMobile(form.mobile) ? undefined : 'شمارهٔ موبایل معتبر نیست.'
  errors.message = form.message.trim().length < 10 ? 'پیام کمی کوتاه است.' : undefined
  if (errors.name || errors.mobile || errors.message) return
  // A real store posts this to its contact endpoint / CRM.
  sent.value = true
  Object.assign(form, { name: '', mobile: '', message: '' })
}
</script>

<template>
  <section class="page-container">
    <div class="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] xl:gap-10">
      <form class="rounded-panel bg-surface p-6 shadow-card sm:p-10 xl:p-14" novalidate @submit.prevent="submit">
        <RichText as="h2" :text="title" class="text-[22px] font-medium md:text-[28px]" />
        <p class="mt-3 text-[14px] leading-[2] text-ink-muted md:text-[15px]">{{ text }}</p>
        <div class="mt-8 grid gap-4 sm:grid-cols-2">
          <FormField label="نام و نام خانوادگی" field-id="contact-name" :error="errors.name">
            <input id="contact-name" v-model="form.name" class="field-control" autocomplete="name" :aria-invalid="errors.name ? 'true' : undefined" />
          </FormField>
          <FormField label="شمارهٔ موبایل" field-id="contact-mobile" :error="errors.mobile">
            <input id="contact-mobile" v-model="form.mobile" class="field-control text-left" dir="ltr" inputmode="tel" autocomplete="tel" placeholder="09xx xxx xxxx" :aria-invalid="errors.mobile ? 'true' : undefined" />
          </FormField>
          <fieldset class="sm:col-span-2">
            <legend class="mb-2 text-[13px] font-semibold md:text-[14px]">موضوع</legend>
            <div class="flex flex-wrap gap-2">
              <label v-for="s in subjects" :key="s" class="cursor-pointer">
                <input v-model="form.subject" type="radio" name="contact-subject" :value="s" class="peer sr-only" />
                <span class="inline-flex h-10 items-center rounded-full bg-tint-soft px-4 text-[13px] font-medium text-ink-muted transition peer-checked:bg-primary peer-checked:text-on-primary peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-2 hover:text-ink">
                  {{ s }}
                </span>
              </label>
            </div>
          </fieldset>
          <FormField label="متن پیام" field-id="contact-message" :error="errors.message" class="sm:col-span-2">
            <textarea id="contact-message" v-model="form.message" rows="5" class="field-control resize-none" :aria-invalid="errors.message ? 'true' : undefined" />
          </FormField>
        </div>
        <div class="mt-6 flex flex-wrap items-center gap-4">
          <button type="submit" class="inline-flex h-[52px] items-center gap-2 rounded-control bg-primary px-8 text-[15px] font-bold text-on-primary transition hover:shadow-card">
            <AppIcon name="message" :size="20" /> {{ submitLabel }}
          </button>
          <p v-if="sent" class="flex items-center gap-2 text-[13px] font-medium text-accent" role="status">
            <AppIcon name="check" :size="18" /> {{ successMessage }}
          </p>
        </div>
      </form>

      <div class="relative min-h-[320px] overflow-hidden rounded-panel bg-tint-soft">
        <img :src="mapImage" alt="نقشهٔ موقعیت فروشگاه" loading="lazy" class="absolute inset-0 size-full object-cover" />
        <div class="absolute inset-x-4 bottom-4 rounded-card bg-surface/95 p-5 shadow-float backdrop-blur md:inset-x-6 md:bottom-6">
          <p class="flex items-start gap-3 text-[14px] leading-[1.9] font-bold">
            <AppIcon name="map-pin" :size="22" class="mt-0.5 shrink-0 text-primary-deep" /> {{ address }}
          </p>
          <p class="mt-2 flex items-center gap-3 text-[13px] text-ink-muted">
            <AppIcon name="clock" :size="20" class="shrink-0" /> {{ hours }}
          </p>
          <SmartLink v-if="mapLink" :to="mapLink" class="mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-[13px] font-bold text-canvas">
            مسیریابی <AppIcon name="arrow-left" :size="16" />
          </SmartLink>
        </div>
      </div>
    </div>
  </section>
</template>
