<script setup lang="ts">
import { isIranMobile } from '@templates/core'
import { nextTick, reactive, ref } from 'vue'
import FormField from '@/components/form/FormField.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import BreadCrumb from '@/components/ui/BreadCrumb.vue'
import type { ContactFormProps } from '.'

defineProps<ContactFormProps>()
const form = reactive({ name: '', phone: '', topic: '', message: '' })
const errors = reactive<Record<string, string>>({})
const sent = ref(false)

async function submit() {
  errors.name = form.name.trim().length > 1 ? '' : 'نام خود را بنویسید.'
  errors.phone = isIranMobile(form.phone) ? '' : 'شمارهٔ موبایل معتبر نیست (مثلاً ۰۹۱۲۳۴۵۶۷۸۹).'
  errors.message = form.message.trim().length > 9 ? '' : 'پیام را کمی کامل‌تر بنویسید.'
  const first = ['name', 'phone', 'message'].find((k) => errors[k])
  await nextTick()
  if (first) return document.getElementById(`contact-${first}`)?.focus()
  // A real site posts the form to its API here.
  sent.value = true
}
const described = (key: string) => (errors[key] ? { 'aria-invalid': 'true' as const, 'aria-describedby': `contact-${key}-error` } : {})
</script>

<template>
  <section class="inner">
    <BreadCrumb :items="[{ label: 'خانه', href: '/' }, { label: title }]" />
    <p v-if="notice" class="mt-3 flex items-start gap-3 rounded-card border border-gold-line bg-highlight p-4 text-sm leading-7"><AppIcon name="alert" :size="20" class="mt-1 text-gold-ink" />{{ notice }}</p>
    <div class="mt-8 grid gap-x-14 gap-y-10 lg:grid-cols-[23rem_1fr]">
      <div>
        <h1 class="text-[1.75rem] font-black md:text-[2.1rem]">{{ title }}</h1><p class="mt-2 leading-8 text-ink-muted">{{ text }}</p>
        <ul class="mt-6 border-t border-line-soft"><li v-for="w in ways" :key="w.title" class="border-b border-line-soft"><component :is="w.href ? 'a' : 'div'" :href="w.href || undefined" class="flex items-center gap-4 py-4 transition-colors" :class="w.href && 'hover:text-gold-ink'"><AppIcon :name="w.icon" :size="24" class="text-gold-ink" /><span class="min-w-0"><b class="block"><bdi>{{ w.title }}</bdi></b><small class="mt-0.5 block text-sm text-ink-muted">{{ w.text }}</small></span></component></li></ul>
      </div>
      <div class="rounded-box border border-line-soft p-5 md:p-8">
        <div v-if="sent" class="grid min-h-80 content-center justify-items-center text-center" role="status"><AppIcon name="file-check" :size="46" :stroke="1.6" class="text-gold-ink" /><p class="mt-4 text-xl font-extrabold">{{ successTitle }}</p><p class="mt-2 text-ink-muted">{{ successText }}</p></div>
        <form v-else class="grid gap-5 sm:grid-cols-2" novalidate @submit.prevent="submit">
          <FormField label="نام" field-id="contact-name" :error="errors.name"><input id="contact-name" v-model="form.name" class="field-control" autocomplete="name" v-bind="described('name')" /></FormField>
          <FormField label="موبایل" field-id="contact-phone" :error="errors.phone"><input id="contact-phone" v-model="form.phone" class="field-control text-left" dir="ltr" inputmode="tel" autocomplete="tel" placeholder="09xx xxx xxxx" v-bind="described('phone')" /></FormField>
          <FormField v-if="topics.length" label="موضوع" field-id="contact-topic" optional class="sm:col-span-2"><select id="contact-topic" v-model="form.topic" class="field-control"><option value="">انتخاب کنید</option><option v-for="t in topics" :key="t.label">{{ t.label }}</option></select></FormField>
          <FormField label="پیام" field-id="contact-message" :error="errors.message" class="sm:col-span-2"><textarea id="contact-message" v-model="form.message" rows="6" class="field-control resize-y" v-bind="described('message')" /></FormField>
          <button type="submit" class="flex h-13 items-center justify-center gap-2 rounded-btn bg-primary px-9 font-bold text-on-primary transition-[filter] hover:brightness-95 sm:justify-self-start">{{ buttonLabel }}<AppIcon name="arrow-left" /></button>
        </form>
      </div>
    </div>
  </section>
</template>
