import { defineBlock } from '@templates/core'
import ServicesStrip from './ServicesStrip.vue'

export type StripIcon = 'card-shield' | 'award' | 'box-return' | 'support-24' | 'truck' | 'shield-check' | 'wallet' | 'headset'

export interface StripItem {
  icon: StripIcon
  title: string
  text: string
}

export interface ServicesStripProps {
  items: StripItem[]
}

export default defineBlock<ServicesStripProps>({
  type: 'services-strip',
  label: 'نوار مزایای فروشگاه',
  description: 'نوار طوسی با آیکون خطی روی لکهٔ هلویی، عنوان دوخطی و جداکنندهٔ عمودی؛ پرداخت امن، ضمانت اصالت، بازگشت کالا و پشتیبانی.',
  category: 'content',
  slots: ['page', 'footer'],
  component: ServicesStrip,
  settings: { spacing: 'md' },
  fields: [
    {
      key: 'items',
      label: 'مزایا',
      type: 'list',
      itemLabel: 'مورد',
      maxItems: 5,
      fields: [
        {
          key: 'icon',
          label: 'آیکون',
          type: 'select',
          options: [
            { label: 'کارت و سپر', value: 'card-shield' },
            { label: 'نشان اصالت', value: 'award' },
            { label: 'بازگشت کالا', value: 'box-return' },
            { label: 'پشتیبانی ۲۴ ساعته', value: 'support-24' },
            { label: 'ارسال', value: 'truck' },
            { label: 'سپر', value: 'shield-check' },
            { label: 'کیف پول', value: 'wallet' },
            { label: 'هدست', value: 'headset' },
          ],
        },
        { key: 'title', label: 'خط اول', type: 'text' },
        { key: 'text', label: 'خط دوم', type: 'text' },
      ],
    },
  ],
  defaults: {
    items: [
      { icon: 'card-shield', title: 'پرداخت', text: 'امن و آسان' },
      { icon: 'award', title: 'ضمانت', text: 'اصالت کالا' },
      { icon: 'box-return', title: '۷ روز ضمانت', text: 'بازگشت کالا' },
      { icon: 'support-24', title: 'پشتیبانی', text: '۲۴ ساعته' },
    ],
  },
})
