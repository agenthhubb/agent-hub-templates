import { defineBlock } from '@templates/core'
import { countryOptions } from '@/blocks/country-grid'
import { cases, type CaseItem } from '@/content/cases'
import CaseCards from './CaseCards.vue'

export interface CaseCardsProps { title: string; text: string; items: CaseItem[]; limit: number; stepLabel: string; moreLabel: string; moreHref: string; ctaLabel: string; ctaHref: string }

export default defineBlock<CaseCardsProps>({
  type: 'case-cards',
  label: 'پرونده‌های موفق',
  description: 'کارت پرونده با تصویر ویزا؛ جزئیات هر پرونده روی همان کارت باز می‌شود.',
  category: 'social',
  component: CaseCards,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'text', label: 'توضیح', type: 'text' },
    {
      key: 'items', label: 'پرونده‌ها', type: 'list', itemLabel: 'پرونده',
      fields: [
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'country', label: 'کشور', type: 'select', options: countryOptions },
        { key: 'image', label: 'تصویر ویزا', type: 'image', help: 'اطلاعات شخصی را پیش از بارگذاری بپوشانید. خالی = نمونهٔ نقاشی‌شده' },
        { key: 'tone', label: 'رنگ نمونه', type: 'select', options: [{ label: 'آبی', value: 'blue' }, { label: 'سبز', value: 'green' }, { label: 'طلایی', value: 'gold' }, { label: 'زرشکی', value: 'red' }] },
        { key: 'name', label: 'متقاضی', type: 'text' },
        { key: 'before', label: 'شروع پرونده', type: 'textarea', help: 'هر سطر یک «برچسب: مقدار»' },
        { key: 'after', label: 'نتیجه', type: 'textarea', help: 'هر سطر یک «برچسب: مقدار»' },
      ],
    },
    { key: 'limit', label: 'تعداد در شروع', type: 'number', min: 1, max: 60 },
    { key: 'stepLabel', label: 'دکمهٔ «بیشتر»', type: 'text', help: 'پرونده‌های بعدی را همان‌جا نشان می‌دهد؛ خالی = ندارد' },
    { key: 'moreLabel', label: 'دکمهٔ صفحهٔ پرونده‌ها', type: 'text' },
    { key: 'moreHref', label: 'لینک دکمه', type: 'link' },
    { key: 'ctaLabel', label: 'دکمهٔ داخل کارت', type: 'text' },
    { key: 'ctaHref', label: 'لینک دکمهٔ داخل کارت', type: 'link' },
  ],
  defaults: { title: 'پرونده‌هایی که به ویزا رسیدند', text: '', items: cases, limit: 3, stepLabel: '', moreLabel: 'همهٔ پرونده‌ها', moreHref: '/cases', ctaLabel: 'پروندهٔ مشابه دارم', ctaHref: '/reservation' },
})
