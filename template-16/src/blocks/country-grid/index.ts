import { defineBlock } from '@templates/core'
import { countries } from '@/content/countries'
import CountryGrid from './CountryGrid.vue'

export interface CountryGridProps { title: string; items: Array<{ country: string; image: string }>; moreLabel: string; moreHref: string }
export const countryOptions = countries.map((c) => ({ label: c.name, value: c.slug }))

export default defineBlock<CountryGridProps>({
  type: 'country-grid',
  label: 'کشورهای پیشنهادی',
  description: 'عکس کشورها با پرچم؛ با رفتن موشواره روی هر عکس سه لینک تحصیل، کار و سرمایه‌گذاری باز می‌شود.',
  category: 'content',
  component: CountryGrid,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'items', label: 'کشورها', type: 'list', itemLabel: 'کشور', maxItems: 14, fields: [{ key: 'country', label: 'کشور', type: 'select', options: countryOptions }, { key: 'image', label: 'عکس دلخواه', type: 'image' }] },
    { key: 'moreLabel', label: 'دکمهٔ پایین', type: 'text' },
    { key: 'moreHref', label: 'لینک دکمه', type: 'link' },
  ],
  defaults: {
    title: 'مقصدهایی که این روزها بیشتر می‌پرسند',
    items: ['uk', 'germany', 'france', 'china', 'romania', 'spain', 'hungary'].map((country) => ({ country, image: '' })),
    moreLabel: 'همهٔ کشورها',
    moreHref: '/countries',
  },
})
