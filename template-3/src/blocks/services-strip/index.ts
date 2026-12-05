import { defineBlock } from '@templates/core'
import ServicesStrip from './ServicesStrip.vue'

export interface ServiceItem {
  image: string
  title: string
}

export interface ServicesStripProps {
  items: ServiceItem[]
}

export default defineBlock<ServicesStripProps>({
  type: 'services-strip',
  label: 'خدمات فروشگاه',
  description: 'ردیف خدمات (ارسال اکسپرس، پرداخت در محل، پشتیبانی، بازگشت کالا، ضمانت اصالت) با آیکون رنگی روی دایرهٔ طوسی.',
  category: 'content',
  slots: ['page', 'footer'],
  component: ServicesStrip,
  settings: { spacing: 'md' },
  fields: [
    {
      key: 'items',
      label: 'خدمات',
      type: 'list',
      itemLabel: 'خدمت',
      maxItems: 6,
      fields: [
        { key: 'image', label: 'آیکون', type: 'image' },
        { key: 'title', label: 'عنوان', type: 'text' },
      ],
    },
  ],
  defaults: {
    items: [
      { image: '/media/services/express.svg', title: 'امکان تحویل اکسپرس' },
      { image: '/media/services/cod.svg', title: 'امکان پرداخت در محل' },
      { image: '/media/services/support.svg', title: '۷ روز هفته، ۲۴ ساعته' },
      { image: '/media/services/return.svg', title: '۷ روز ضمانت بازگشت کالا' },
      { image: '/media/services/original.svg', title: 'ضمانت اصل بودن کالا' },
    ],
  },
})
