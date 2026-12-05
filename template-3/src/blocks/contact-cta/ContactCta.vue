<script setup lang="ts">
import { RichText } from '@templates/core'
import { nextTick, reactive, ref, useId } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { ContactCtaProps } from '.'

defineProps<ContactCtaProps>()
const uid = useId()
const form = reactive({ first: '', last: '', email: '', subject: '' })
const errors = reactive<Partial<Record<keyof typeof form, string>>>({})
const sent = ref(false)
const formEl = ref<HTMLFormElement | null>(null)

async function submit() {
  errors.first = form.first.trim().length < 2 ? 'نام را بنویسید.' : undefined
  errors.last = form.last.trim().length < 2 ? 'نام خانوادگی را بنویسید.' : undefined
  errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()) ? undefined : 'ایمیل معتبر نیست.'
  errors.subject = form.subject.trim().length < 5 ? 'موضوع را کمی بیشتر توضیح دهید.' : undefined
  if (Object.values(errors).some(Boolean)) {
    await nextTick()
    formEl.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    return
  }
  // A real store sends this to its CRM / support inbox.
  sent.value = true
  Object.assign(form, { first: '', last: '', email: '', subject: '' })
}
const inv = (k: keyof typeof form) => (errors[k] ? 'true' : undefined)
const desc = (k: keyof typeof form) => (errors[k] ? `${uid}-${k}-e` : undefined)
</script>

<template>
  <section class="relative">
    <!-- navy band: from the right edge of the screen to ~35% of the content -->
    <div class="band absolute top-0 right-0 hidden h-[345px] bg-accent lg:block" aria-hidden="true" />
    <div class="page-container relative">
      <div class="rounded-panel bg-accent p-6 sm:p-10 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,36%)] lg:rounded-none lg:bg-transparent lg:p-0 lg:pt-12">
        <div class="hidden lg:relative lg:block">
          <img :src="image" alt="" loading="lazy" class="absolute -top-14 left-[-2%] w-[min(420px,64%)]" />
        </div>
        <div class="text-white lg:order-first">
          <RichText as="h2" :text="title" class="text-[20px] leading-[1.8] font-black md:text-[24px] xl:text-[26px]" :style="{ '--emphasis': emphasis }" />
          <p class="mt-3 max-w-[30em] text-[14px] leading-[2.1] text-white/85 md:text-[15px]">{{ text }}</p>

          <div class="mt-7 lg:mt-9 lg:max-w-[min(420px,100%)]">
            <form v-if="!sent" ref="formEl" class="grid grid-cols-2 gap-3 rounded-panel bg-surface p-5 text-ink shadow-float md:p-6" novalidate @submit.prevent="submit">
              <div>
                <label :for="`${uid}-first`" class="sr-only">نام</label>
                <input :id="`${uid}-first`" v-model="form.first" class="field-control h-[52px] min-h-0 text-[13px]" placeholder="نام" autocomplete="given-name" :aria-invalid="inv('first')" :aria-describedby="desc('first')" />
                <p v-if="errors.first" :id="`${uid}-first-e`" class="mt-1 text-[11px] text-[#e0243e]">{{ errors.first }}</p>
              </div>
              <div>
                <label :for="`${uid}-last`" class="sr-only">نام خانوادگی</label>
                <input :id="`${uid}-last`" v-model="form.last" class="field-control h-[52px] min-h-0 text-[13px]" placeholder="نام خانوادگی" autocomplete="family-name" :aria-invalid="inv('last')" :aria-describedby="desc('last')" />
                <p v-if="errors.last" :id="`${uid}-last-e`" class="mt-1 text-[11px] text-[#e0243e]">{{ errors.last }}</p>
              </div>
              <div class="col-span-2">
                <label :for="`${uid}-email`" class="sr-only">ایمیل</label>
                <input :id="`${uid}-email`" v-model="form.email" type="email" dir="ltr" class="field-control h-[52px] min-h-0 text-right text-[13px] placeholder:text-right" placeholder="ایمیل" autocomplete="email" :aria-invalid="inv('email')" :aria-describedby="desc('email')" />
                <p v-if="errors.email" :id="`${uid}-email-e`" class="mt-1 text-[11px] text-[#e0243e]">{{ errors.email }}</p>
              </div>
              <div class="col-span-2">
                <label :for="`${uid}-subject`" class="sr-only">موضوع</label>
                <textarea :id="`${uid}-subject`" v-model="form.subject" rows="3" class="field-control resize-none text-[13px]" placeholder="موضوع" :aria-invalid="inv('subject')" :aria-describedby="desc('subject')" />
                <p v-if="errors.subject" :id="`${uid}-subject-e`" class="mt-1 text-[11px] text-[#e0243e]">{{ errors.subject }}</p>
              </div>
              <button type="submit" class="col-span-2 mt-1 h-[52px] rounded-control bg-accent text-[14px] font-bold text-on-accent transition hover:brightness-125">{{ submitLabel }}</button>
            </form>
            <div v-else class="rounded-panel bg-surface p-8 text-center text-ink shadow-float" role="status">
              <span class="mx-auto grid size-14 place-items-center rounded-full bg-accent text-on-accent"><AppIcon name="check" :size="28" /></span>
              <p class="mt-4 text-[14px] leading-[2]">{{ successMessage }}</p>
              <button type="button" class="mt-4 text-[13px] font-bold text-accent underline" @click="sent = false">ارسال درخواست دیگر</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.band {
  width: calc(var(--page-gutter) + (100% - 2 * var(--page-gutter)) * 0.64);
}
@media (width >= 96rem) {
  .band {
    width: calc((100% - var(--page-max)) / 2 + var(--page-max) * 0.64);
  }
}
</style>
