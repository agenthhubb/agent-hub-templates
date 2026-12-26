<script setup lang="ts">
import { isIranMobile } from '@templates/core'
import { nextTick, reactive, ref } from 'vue'
import FormField from '@/components/form/FormField.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { ContactFormProps } from '.'

defineProps<ContactFormProps>()
const form = reactive({ name: '', phone: '', topic: '', message: '' })
const errors = reactive<Record<string, string>>({})
const sent = ref(false)

async function submit() {
  errors.name = form.name.trim().length > 1 ? '' : 'نام خود را بنویسید.'
  errors.phone = isIranMobile(form.phone) ? '' : 'شمارهٔ موبایل معتبر نیست (مثلاً ۰۹۱۲۳۴۵۶۷۸۹).'
  errors.message = form.message.trim().length > 9 ? '' : 'پیام را کمی کامل‌تر بنویسید.'
  const first = ['name', 'phone', 'message'].find((key) => errors[key])
  if (first) {
    await nextTick()
    return document.getElementById(`contact-${first}`)?.focus()
  }
  // A real site posts the form to its API here.
  sent.value = true
}
const described = (key: string) => (errors[key] ? { 'aria-invalid': 'true' as const, 'aria-describedby': `contact-${key}-error` } : {})
</script>

<template>
  <section class="border-b border-line">
    <div class="rail lg:grid lg:grid-cols-[2fr_3fr]">
      <div class="border-b border-line p-5 py-10 md:p-10 lg:border-e lg:border-b-0">
        <h2 class="text-balance text-2xl font-extrabold md:text-3xl">{{ title }}</h2><p class="mt-3 leading-8 text-ink-muted">{{ text }}</p>
        <ul class="mt-8 flex flex-col gap-3">
          <li v-for="w in ways" :key="w.title"><component :is="w.href ? 'a' : 'div'" :href="w.href || undefined" class="flex items-center gap-4 rounded-box border border-line p-4 transition" :class="w.href && 'hover:border-primary/40 hover:shadow-lift'"><span class="grid size-11 shrink-0 place-items-center rounded-btn bg-primary-pale text-primary"><AppIcon :name="w.icon" :size="20" /></span><span class="min-w-0"><span class="block font-bold"><bdi>{{ w.title }}</bdi></span><span class="text-xs leading-6 text-ink-muted">{{ w.text }}</span></span></component></li>
        </ul>
      </div>
      <div class="p-5 py-10 md:p-10">
        <div v-if="sent" class="flex h-full min-h-80 flex-col items-center justify-center text-center" role="status"><span class="grid size-16 place-items-center rounded-full bg-primary text-on-primary"><AppIcon name="check" :size="32" /></span><p class="mt-6 text-2xl font-extrabold">{{ successTitle }}</p><p class="mt-3 text-ink-muted">{{ successText }}</p></div>
        <form v-else class="grid gap-5 sm:grid-cols-2" novalidate @submit.prevent="submit">
          <FormField label="نام" field-id="contact-name" :error="errors.name"><input id="contact-name" v-model="form.name" class="field-control" autocomplete="name" v-bind="described('name')" /></FormField>
          <FormField label="موبایل" field-id="contact-phone" :error="errors.phone"><input id="contact-phone" v-model="form.phone" class="field-control text-left" dir="ltr" inputmode="tel" autocomplete="tel" placeholder="09xx xxx xxxx" v-bind="described('phone')" /></FormField>
          <FormField v-if="topics.length" label="موضوع" field-id="contact-topic" optional class="sm:col-span-2"><select id="contact-topic" v-model="form.topic" class="field-control"><option value="">انتخاب کنید</option><option v-for="t in topics" :key="t">{{ t }}</option></select></FormField>
          <FormField label="پیام" field-id="contact-message" :error="errors.message" class="sm:col-span-2"><textarea id="contact-message" v-model="form.message" rows="6" class="field-control resize-y" v-bind="described('message')" /></FormField>
          <button type="submit" class="btn-bevel flex h-13 items-center justify-center gap-2 rounded-lg text-[16px] font-bold transition-opacity hover:opacity-90 sm:col-span-2">{{ buttonLabel }}<AppIcon name="send" :size="18" /></button>
        </form>
      </div>
    </div>
  </section>
</template>
