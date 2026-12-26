<script setup lang="ts">
import { formatPrice, isIranMobile, SmartLink } from '@templates/core'
import { computed, nextTick, reactive, ref, useId } from 'vue'
import { useRoute } from 'vue-router'
import DemoSite from '@/components/demo/DemoSite.vue'
import FormField from '@/components/form/FormField.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import { demos, findDemo } from '@/content/demos'
import type { LicenceFormProps } from '.'

const props = defineProps<LicenceFormProps>()
const uid = useId()
const route = useRoute()
const plan = ref(0)
const chosen = computed(() => props.plans[plan.value] ?? props.plans[0])
// «خرید» on a preview passes the site along: /buy?demo=slug
const demo = ref(findDemo(route.query.demo)?.slug ?? demos[0]!.slug)
const spec = computed(() => findDemo(demo.value)!)
const form = reactive({ name: '', phone: '', domain: '' })
const errors = reactive({ name: '', phone: '', domain: '' })
const sent = ref(false)
const done = ref<HTMLElement | null>(null)

async function submit() {
  errors.name = form.name.trim().length > 1 ? '' : 'نام خود را بنویسید.'
  errors.phone = isIranMobile(form.phone) ? '' : 'شمارهٔ موبایل معتبر نیست (مثلاً ۰۹۱۲۳۴۵۶۷۸۹).'
  errors.domain = !form.domain.trim() || /^[\w\-./:\u0600-\u06FF]+\.[\w\u0600-\u06FF]{2,}\/?$/.test(form.domain.trim()) ? '' : 'نشانی دامنه کامل نیست (مثلاً example.ir).'
  const first = (['name', 'phone', 'domain'] as const).find((k) => errors[k])
  // A real site creates the order here and moves on to the payment gateway.
  if (!first) sent.value = true
  await nextTick()
  if (first) document.getElementById(`${uid}-${first}`)?.focus()
  else done.value?.focus()
}
const described = (key: keyof typeof errors) => (errors[key] ? { 'aria-invalid': 'true' as const, 'aria-describedby': `${uid}-${key}-error` } : {})
</script>

<template>
  <section class="wrap">
    <h1 class="text-[1.8rem] font-black md:text-[2.4rem]">{{ title }}</h1><p class="mt-2 max-w-165 text-ink-muted">{{ text }}</p>
    <div v-if="sent" ref="done" tabindex="-1" role="status" class="mt-10 grid min-h-90 content-center justify-items-center rounded-card border border-line bg-surface p-8 text-center outline-none"><span class="grid size-16 place-items-center rounded-full bg-primary text-on-primary"><AppIcon name="check" :size="30" :stroke="3" /></span><p class="mt-5 text-xl font-extrabold">{{ successTitle }}</p><p class="mt-1 text-ink-muted">{{ chosen?.title }}، {{ formatPrice(chosen?.price ?? 0) }} تومان</p><p class="mt-3 max-w-100 text-ink-muted">{{ successText }}</p><button type="button" class="mt-6 font-bold text-accent underline underline-offset-8" @click="sent = false">ویرایش سفارش</button></div>
    <form v-else class="mt-10 grid items-start gap-6 lg:grid-cols-[1fr_23rem]" novalidate @submit.prevent="submit">
      <div class="grid gap-9 rounded-card border border-line bg-surface p-5 md:p-8">
        <fieldset><legend class="mb-3 font-extrabold">مجوز</legend>
          <div class="grid gap-3 md:grid-cols-3"><label v-for="(p, i) in plans" :key="p.title" class="relative flex cursor-pointer flex-col rounded-box border-2 p-4 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent" :class="plan === i ? 'border-accent bg-band' : 'border-line hover:border-ink/30'"><input v-model="plan" type="radio" name="plan" :value="i" class="sr-only" /><b class="flex items-center justify-between text-[1.05rem]">{{ p.title }}<i class="grid size-5 place-items-center rounded-full border-2" :class="plan === i ? 'border-primary bg-primary text-on-primary' : 'border-line'"><AppIcon v-if="plan === i" name="check" :size="12" :stroke="4" /></i></b><span class="text-[0.85rem] text-ink-muted">{{ p.text }}</span><span class="mt-auto pt-4"><s v-if="p.oldPrice" class="block text-[0.82rem] text-ink-muted"><span class="sr-only">قیمت قبلی: </span>{{ formatPrice(p.oldPrice) }}</s><b class="font-black">{{ formatPrice(p.price) }}</b> <small class="text-ink-muted">تومان</small></span></label></div>
        </fieldset>
        <div class="grid gap-5 sm:grid-cols-2">
          <FormField label="نام و نام خانوادگی" :field-id="`${uid}-name`" :error="errors.name"><input :id="`${uid}-name`" v-model="form.name" class="field-control" autocomplete="name" v-bind="described('name')" /></FormField>
          <FormField label="موبایل" :field-id="`${uid}-phone`" :error="errors.phone"><input :id="`${uid}-phone`" v-model="form.phone" class="field-control text-left" dir="ltr" inputmode="tel" autocomplete="tel" placeholder="09xx xxx xxxx" v-bind="described('phone')" /></FormField>
          <FormField label="دامنهٔ سایت" :field-id="`${uid}-domain`" :error="errors.domain" optional><input :id="`${uid}-domain`" v-model="form.domain" class="field-control text-left" dir="ltr" inputmode="url" placeholder="example.ir" v-bind="described('domain')" /></FormField>
          <FormField :label="siteLabel" :field-id="`${uid}-demo`"><select :id="`${uid}-demo`" v-model="demo" class="field-control"><option v-for="d in demos" :key="d.slug" :value="d.slug">{{ d.title }}</option></select></FormField>
        </div>
      </div>
      <aside class="overflow-hidden rounded-card border border-line bg-surface lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
        <SmartLink :to="`/demos/${spec.slug}`" class="group relative block h-46 overflow-hidden border-b border-line -outline-offset-2"><div class="absolute start-0 top-0 w-300 origin-top-right scale-[.307]" inert aria-hidden="true"><DemoSite :key="spec.slug" :spec="spec" /></div><span class="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 to-transparent px-4 pt-10 pb-2.5 text-sm font-bold text-white">{{ spec.title }}</span></SmartLink>
        <div class="p-5">
          <ul class="grid gap-2 text-[0.92rem]"><li v-for="x in includes" :key="x.text" class="flex items-start gap-2.5"><AppIcon name="check" :size="17" :stroke="3" class="mt-1.5 text-accent" />{{ x.text }}</li></ul>
          <p class="mt-5 flex items-baseline justify-between border-t border-line pt-4" aria-live="polite"><span class="text-ink-muted">قابل پرداخت</span><span><b class="text-xl font-black">{{ formatPrice(chosen?.price ?? 0) }}</b> <small class="text-ink-muted">تومان</small></span></p>
          <button type="submit" class="mt-4 flex h-14 w-full items-center justify-center gap-2 rounded-btn bg-primary font-bold text-on-primary transition hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-14px_var(--theme-primary)]">{{ buttonLabel }}<AppIcon name="arrow-left" :size="18" /></button>
          <p v-if="note" class="mt-3 text-center text-[0.8rem] leading-6 text-ink-muted">{{ note }}</p>
        </div>
      </aside>
    </form>
  </section>
</template>
