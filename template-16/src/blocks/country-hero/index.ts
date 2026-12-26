import { defineBlock } from '@templates/core'
import { countryOptions } from '@/blocks/country-grid'
import CountryHero from './CountryHero.vue'

export interface CountryHeroProps { country: string; ctaTitle: string; ctaText: string; ctaLabel: string; ctaHref: string }

export default defineBlock<CountryHeroProps>({
  type: 'country-hero',
  label: 'سرآغاز کشور',
  description: 'پرچم، نام، چهار عدد کلیدی و عکس کشور؛ با زبانه‌های تحصیل، کار و سرمایه‌گذاری. کشور از نشانی صفحه خوانده می‌شود.',
  category: 'hero',
  component: CountryHero,
  settings: { spacing: 'md' },
  fields: [
    { key: 'country', label: 'کشور پیش‌فرض', type: 'select', options: countryOptions, help: 'وقتی نشانی صفحه کشوری نداشته باشد' },
    { key: 'ctaTitle', label: 'عنوان کارت روی عکس', type: 'text' },
    { key: 'ctaText', label: 'متن کارت', type: 'text' },
    { key: 'ctaLabel', label: 'دکمهٔ کارت', type: 'text' },
    { key: 'ctaHref', label: 'لینک دکمه', type: 'link' },
  ],
  defaults: { country: 'germany', ctaTitle: 'پرونده‌تان را با یک مشاور مرور کنید', ctaText: 'نیم ساعت، تلفنی یا حضوری', ctaLabel: 'رزرو وقت', ctaHref: '/reservation' },
})
