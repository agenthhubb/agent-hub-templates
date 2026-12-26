import { defineBlock } from '@templates/core'
import { countryOptions } from '@/blocks/country-grid'
import { offers, type Offer } from '@/content/offers'
import OfferList from './OfferList.vue'

export interface OfferListProps { title: string; text: string; items: Offer[]; buttonLabel: string }

export default defineBlock<OfferListProps>({
  type: 'offer-list',
  label: 'فهرست فرصت‌ها',
  description: 'کارت فرصت‌های تحصیل، کار و سرمایه‌گذاری با فیلتر نوع، رشته و کشور.',
  category: 'content',
  component: OfferList,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'text' },
    { key: 'text', label: 'توضیح', type: 'textarea' },
    { key: 'buttonLabel', label: 'دکمهٔ کارت', type: 'text' },
    {
      key: 'items', label: 'فرصت‌ها', type: 'list', itemLabel: 'فرصت',
      fields: [
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'country', label: 'کشور', type: 'select', options: countryOptions },
        { key: 'kind', label: 'نوع', type: 'select', options: ['تحصیل', 'کار', 'سرمایه‌گذاری'].map((v) => ({ label: v, value: v })) },
        { key: 'field', label: 'رشته یا حوزه', type: 'text' },
        { key: 'image', label: 'عکس', type: 'image' },
        { key: 'points', label: 'نکته‌ها', type: 'textarea', help: 'هر سطر یک نکته' },
        { key: 'deadline', label: 'مهلت', type: 'text' },
        { key: 'href', label: 'لینک', type: 'link' },
      ],
    },
  ],
  defaults: { title: 'فرصت‌های باز', text: 'پذیرش‌ها و موقعیت‌هایی که هنوز مهلت دارند. فهرست هر شنبه به‌روز می‌شود.', items: offers, buttonLabel: 'شرایطم به این می‌خورد؟' },
})
