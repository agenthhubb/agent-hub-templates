<script setup lang="ts">
import { isIranMobile, toFaDigits, toLatinDigits } from '@templates/core'
import { computed, nextTick, onBeforeUnmount, reactive, ref, useId } from 'vue'
import ChoiceCard from '@/components/form/ChoiceCard.vue'
import FormField from '@/components/form/FormField.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import TailButton from '@/components/ui/TailButton.vue'
import type { PrescriptionFormProps } from '.'

const props = defineProps<PrescriptionFormProps>()
const uid = useId()

const lines = (text: string) =>
  text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
const stepList = computed(() => lines(props.steps))
const insurerList = computed(() => lines(props.insurers))

/* ── the photos ─────────────────────────────────────────── */
const MAX_FILES = 3
const TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif', 'application/pdf']
interface Upload {
  id: number
  name: string
  size: string
  url: string
  pdf: boolean
}
let nextId = 0
const uploads = ref<Upload[]>([])
const fileInput = ref<HTMLInputElement | null>(null)
const dragging = ref(false)

const sizeLabel = (bytes: number) => (bytes < 1024 * 1024 ? `${toFaDigits(Math.max(1, Math.round(bytes / 1024)))} کیلوبایت` : `${toFaDigits((bytes / 1024 / 1024).toFixed(1))} مگابایت`)

function addFiles(list: FileList | null | undefined) {
  if (!list?.length) return
  errors.files = ''
  for (const file of Array.from(list)) {
    if (uploads.value.length >= MAX_FILES) {
      errors.files = `حداکثر ${toFaDigits(MAX_FILES)} فایل می‌توانید بفرستید.`
      break
    }
    const type = file.type || (/\.hei[cf]$/i.test(file.name) ? 'image/heic' : '')
    if (!TYPES.includes(type)) {
      errors.files = `«${file.name}» عکس یا PDF نیست؛ فقط JPG، PNG، WEBP، HEIC یا PDF.`
      continue
    }
    if (file.size > props.maxSizeMb * 1024 * 1024) {
      errors.files = `حجم «${file.name}» بیشتر از ${toFaDigits(props.maxSizeMb)} مگابایت است.`
      continue
    }
    const pdf = type === 'application/pdf'
    uploads.value.push({ id: nextId++, name: file.name, size: sizeLabel(file.size), url: pdf ? '' : URL.createObjectURL(file), pdf })
  }
  if (fileInput.value) fileInput.value.value = ''
}

function removeUpload(id: number) {
  const u = uploads.value.find((x) => x.id === id)
  if (u?.url) URL.revokeObjectURL(u.url)
  uploads.value = uploads.value.filter((x) => x.id !== id)
}

function onDrop(e: DragEvent) {
  dragging.value = false
  addFiles(e.dataTransfer?.files)
}

onBeforeUnmount(() => uploads.value.forEach((u) => u.url && URL.revokeObjectURL(u.url)))

/* ── the form ───────────────────────────────────────────── */
type Mode = 'photo' | 'code'
const modes: { id: Mode; label: string }[] = [
  { id: 'photo', label: 'عکس نسخه کاغذی' },
  { id: 'code', label: 'نسخه الکترونیک' },
]
const mode = ref<Mode>('photo')
const form = reactive({ nationalId: '', code: '', name: '', phone: '', insurer: '', delivery: 'courier', address: '', notes: '' })
const errors = reactive({ files: '', nationalId: '', code: '', name: '', phone: '', address: '' })
const sent = ref<{ code: string; name: string } | null>(null)
const result = ref<HTMLElement | null>(null)

/** Iranian national id: 10 digits with a mod-11 check digit. */
function validNationalId(raw: string) {
  const v = toLatinDigits(raw).replace(/\D/g, '')
  if (!/^\d{10}$/.test(v) || /^(\d)\1{9}$/.test(v)) return false
  const sum = v
    .slice(0, 9)
    .split('')
    .reduce((s, d, i) => s + Number(d) * (10 - i), 0)
  const r = sum % 11
  const check = Number(v[9])
  return r < 2 ? check === r : check === 11 - r
}

function validate() {
  errors.files = mode.value === 'photo' && !uploads.value.length ? 'عکس نسخه را بارگذاری کنید.' : ''
  errors.nationalId = mode.value === 'code' && !validNationalId(form.nationalId) ? 'کد ملی معتبر نیست.' : ''
  errors.code = mode.value === 'code' && !/^\d{4,12}$/.test(toLatinDigits(form.code).trim()) ? 'کد رهگیری نسخه را درست وارد کنید (۴ تا ۱۲ رقم).' : ''
  errors.name = form.name.trim().length < 3 ? 'نام و نام خانوادگی را وارد کنید.' : ''
  errors.phone = isIranMobile(form.phone) ? '' : 'شمارهٔ موبایل معتبر نیست.'
  errors.address = form.delivery === 'courier' && form.address.trim().length < 10 ? 'نشانی را کامل بنویسید.' : ''
  return !Object.values(errors).some(Boolean)
}

async function submit(e: Event) {
  if (!validate()) {
    await nextTick()
    ;(e.target as HTMLFormElement).querySelector<HTMLElement>('[aria-invalid="true"], [data-invalid="true"]')?.focus()
    return
  }
  // A real store uploads the photos with the form and opens a ticket for the pharmacist.
  const code = `NR-${Math.floor(100000 + Math.random() * 900000)}`
  sent.value = { code, name: form.name.trim() }
  uploads.value.forEach((u) => u.url && URL.revokeObjectURL(u.url))
  uploads.value = []
  Object.assign(form, { nationalId: '', code: '', name: '', phone: '', insurer: '', address: '', notes: '' })
  await nextTick()
  result.value?.focus()
}

function again() {
  sent.value = null
  nextTick(() => document.getElementById(`${uid}-name`)?.focus())
}

const invalid = (key: keyof typeof errors) => (errors[key] ? 'true' : undefined)
const describe = (key: keyof typeof errors) => (errors[key] ? `${uid}-${key}-error` : undefined)
</script>

<template>
  <section class="page-container">
    <div class="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12 xl:gap-16">
      <!-- intro and steps -->
      <div class="lg:sticky lg:top-8 lg:self-start lg:pt-2">
        <SectionTitle :title="title" />
        <p v-if="text" class="mt-3 text-justify text-[13.5px] leading-[2.05] text-ink/75 md:text-[14.5px]">{{ text }}</p>
        <ol v-if="stepList.length" class="mt-6 space-y-3 md:mt-8">
          <li v-for="(step, i) in stepList" :key="step" class="flex items-center gap-4 rounded-card bg-surface p-3.5 pe-5 ring-1 ring-line md:p-4">
            <span class="grid size-11 shrink-0 place-items-center rounded-full bg-mint text-[16px] font-black text-badge ring-4 ring-mint-line/60" aria-hidden="true">{{ toFaDigits(i + 1) }}</span>
            <span class="text-[13px] leading-[1.9] font-semibold text-heading md:text-[14px]">{{ step }}</span>
          </li>
        </ol>
      </div>

      <!-- the form card -->
      <div class="rounded-panel bg-surface p-5 shadow-card ring-1 ring-line sm:p-7 md:p-9">
        <div v-if="sent" ref="result" tabindex="-1" class="flex flex-col items-center py-6 text-center outline-none md:py-10" role="status">
          <span class="grid size-20 place-items-center rounded-full bg-mint text-primary ring-8 ring-mint-line/50"><AppIcon name="check" :size="40" /></span>
          <h3 class="mt-6 text-[19px] font-black text-heading md:text-[22px]">{{ successTitle }}</h3>
          <p class="mt-3 max-w-md text-[13.5px] leading-[2] text-ink/75 md:text-[14.5px]">{{ sent.name }} عزیز، {{ successText }}</p>
          <p class="mt-5 flex items-center gap-3 rounded-control bg-mist px-5 py-3 text-[13.5px]">
            کد پیگیری:
            <bdi dir="ltr" class="text-[17px] font-black tracking-wide text-primary-deep">{{ sent.code }}</bdi>
          </p>
          <button type="button" class="mt-7 text-[13.5px] font-bold text-primary underline-offset-4 hover:underline" @click="again">ارسال نسخهٔ دیگر</button>
        </div>

        <form v-else class="space-y-5 md:space-y-6" novalidate @submit.prevent="submit">
          <!-- photo / e-prescription -->
          <div role="radiogroup" aria-label="نوع نسخه" class="grid grid-cols-2 gap-1 rounded-full bg-mist p-1">
            <label
              v-for="m in modes"
              :key="m.id"
              class="relative cursor-pointer rounded-full py-2.5 text-center text-[13px] font-bold transition md:text-[14px]"
              :class="mode === m.id ? 'bg-primary text-on-primary shadow-glow' : 'text-ink/70 hover:text-heading'"
            >
              <input v-model="mode" type="radio" class="peer sr-only" :name="`${uid}-mode`" :value="m.id" />
              <span class="absolute inset-0 rounded-full peer-focus-visible:ring-2 peer-focus-visible:ring-accent" aria-hidden="true" />
              {{ m.label }}
            </label>
          </div>

          <div v-if="mode === 'photo'">
            <span :id="`${uid}-files-label`" class="mb-2 block text-[13px] font-semibold md:text-[14px]">عکس نسخه</span>
            <label
              :for="`${uid}-files`"
              class="flex cursor-pointer flex-col items-center rounded-card border-2 border-dashed px-4 py-7 text-center transition focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 md:py-9"
              :class="dragging ? 'border-primary bg-primary-pale' : errors.files && !uploads.length ? 'border-danger/60 bg-mist' : 'border-line-strong bg-mist hover:border-primary/60'"
              :data-invalid="errors.files && !uploads.length ? 'true' : undefined"
              @dragenter.prevent="dragging = true"
              @dragover.prevent="dragging = true"
              @dragleave.prevent="dragging = false"
              @drop.prevent="onDrop"
            >
              <span class="grid size-14 place-items-center rounded-full bg-surface text-primary shadow-soft"><AppIcon name="upload" :size="28" /></span>
              <span class="mt-3 text-[14px] font-bold text-heading md:text-[15px]">عکس را اینجا رها کنید یا <span class="text-primary underline underline-offset-4">انتخاب کنید</span></span>
              <span class="mt-1.5 text-[12px] text-ink-muted">JPG، PNG، HEIC یا PDF — تا {{ toFaDigits(maxSizeMb) }} مگابایت، حداکثر {{ toFaDigits(MAX_FILES) }} فایل</span>
              <input
                :id="`${uid}-files`"
                ref="fileInput"
                type="file"
                class="sr-only"
                multiple
                accept="image/jpeg,image/png,image/webp,image/heic,image/heif,application/pdf,.heic,.heif"
                :aria-labelledby="`${uid}-files-label`"
                :aria-invalid="invalid('files')"
                :aria-describedby="describe('files')"
                @change="addFiles(($event.target as HTMLInputElement).files)"
              />
            </label>
            <ul v-if="uploads.length" class="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <li v-for="u in uploads" :key="u.id" class="flex items-center gap-3 rounded-control bg-mist p-2 pe-1.5 ring-1 ring-line sm:flex-col sm:items-stretch sm:p-2">
                <span class="grid size-14 shrink-0 place-items-center overflow-hidden rounded-chip bg-surface sm:aspect-[4/3] sm:size-auto">
                  <img v-if="u.url" :src="u.url" :alt="`پیش‌نمایش ${u.name}`" class="size-full object-cover" />
                  <AppIcon v-else name="prescription" :size="30" class="text-primary" />
                </span>
                <span class="min-w-0 flex-1 sm:flex sm:items-center sm:gap-1">
                  <span class="min-w-0 flex-1">
                    <span class="block truncate text-[12.5px] font-semibold" dir="auto">{{ u.name }}</span>
                    <span class="block text-[11.5px] text-ink-muted">{{ u.size }}</span>
                  </span>
                  <button type="button" class="hidden size-8 shrink-0 place-items-center rounded-full text-ink-muted transition hover:bg-surface hover:text-danger sm:grid" :aria-label="`حذف ${u.name}`" @click="removeUpload(u.id)">
                    <AppIcon name="trash" :size="17" />
                  </button>
                </span>
                <button type="button" class="grid size-9 shrink-0 place-items-center rounded-full text-ink-muted transition hover:bg-surface hover:text-danger sm:hidden" :aria-label="`حذف ${u.name}`" @click="removeUpload(u.id)">
                  <AppIcon name="trash" :size="18" />
                </button>
              </li>
            </ul>
            <p v-if="errors.files" :id="`${uid}-files-error`" class="mt-1.5 text-[12px] font-medium text-[#e0243e]" role="alert">{{ errors.files }}</p>
          </div>

          <div v-else class="grid gap-5 sm:grid-cols-2">
            <FormField label="کد ملی بیمار" :field-id="`${uid}-nationalId`" :error="errors.nationalId">
              <input
                :id="`${uid}-nationalId`"
                v-model="form.nationalId"
                class="field-control"
                dir="ltr"
                inputmode="numeric"
                maxlength="10"
                placeholder="۰۰۱۲۳۴۵۶۷۸"
                :aria-invalid="invalid('nationalId')"
                :aria-describedby="describe('nationalId')"
              />
            </FormField>
            <FormField label="کد رهگیری نسخه" :field-id="`${uid}-code`" :error="errors.code">
              <input :id="`${uid}-code`" v-model="form.code" class="field-control" dir="ltr" inputmode="numeric" maxlength="12" placeholder="۱۲۳۴۵۶" :aria-invalid="invalid('code')" :aria-describedby="describe('code')" />
            </FormField>
          </div>

          <div class="grid gap-5 sm:grid-cols-2">
            <FormField label="نام و نام خانوادگی" :field-id="`${uid}-name`" :error="errors.name">
              <input :id="`${uid}-name`" v-model="form.name" class="field-control" autocomplete="name" :aria-invalid="invalid('name')" :aria-describedby="describe('name')" />
            </FormField>
            <FormField label="شمارهٔ موبایل" :field-id="`${uid}-phone`" :error="errors.phone">
              <input
                :id="`${uid}-phone`"
                v-model="form.phone"
                class="field-control text-left"
                dir="ltr"
                type="tel"
                inputmode="tel"
                autocomplete="tel"
                placeholder="09xx xxx xxxx"
                :aria-invalid="invalid('phone')"
                :aria-describedby="describe('phone')"
              />
            </FormField>
          </div>

          <FormField v-if="insurerList.length" label="بیمهٔ درمانی" :field-id="`${uid}-insurer`" optional>
            <div class="relative">
              <select :id="`${uid}-insurer`" v-model="form.insurer" class="field-control appearance-none pe-10">
                <option value="">انتخاب کنید</option>
                <option v-for="ins in insurerList" :key="ins" :value="ins">{{ ins }}</option>
              </select>
              <AppIcon name="chevron-down" :size="18" class="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-ink-muted" />
            </div>
          </FormField>

          <fieldset>
            <legend class="mb-2 text-[13px] font-semibold md:text-[14px]">روش تحویل</legend>
            <div class="grid gap-3 sm:grid-cols-2">
              <ChoiceCard v-model="form.delivery" :name="`${uid}-delivery`" value="courier" title="ارسال به نشانی" text="پیک در شیراز، پست در سایر شهرها" icon="truck" />
              <ChoiceCard v-model="form.delivery" :name="`${uid}-delivery`" value="pickup" title="تحویل از داروخانه" text="آماده‌سازی و تحویل حضوری" icon="store" />
            </div>
          </fieldset>

          <FormField v-if="form.delivery === 'courier'" label="نشانی" :field-id="`${uid}-address`" :error="errors.address">
            <textarea :id="`${uid}-address`" v-model="form.address" rows="2" class="field-control resize-y" autocomplete="street-address" :aria-invalid="invalid('address')" :aria-describedby="describe('address')" />
          </FormField>

          <FormField label="توضیحات برای داروساز" :field-id="`${uid}-notes`" optional>
            <textarea :id="`${uid}-notes`" v-model="form.notes" rows="2" class="field-control resize-y" placeholder="مثلاً حساسیت دارویی یا داروی جایگزین" />
          </FormField>

          <div class="flex flex-wrap items-center justify-between gap-4 pt-1">
            <p class="flex items-center gap-2 text-[12px] text-ink-muted"><AppIcon name="shield-check" :size="18" class="text-primary" /> اطلاعات نسخه فقط در اختیار داروساز است.</p>
            <TailButton :label="submitLabel" type="submit" size="lg" />
          </div>
        </form>
      </div>
    </div>
  </section>
</template>
