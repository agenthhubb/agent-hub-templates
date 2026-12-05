import { defineBlock } from '@templates/core'
import ServicesStrip from './ServicesStrip.vue'

export interface ServiceItem {
  icon: 'smartphone' | 'box' | 'earbuds' | 'price' | 'truck' | 'shield-check' | 'headset' | 'gift'
  title: string
  text: string
}

export interface ServicesStripProps {
  items: ServiceItem[]
}

export default defineBlock<ServicesStripProps>({
  type: 'services-strip',
  label: 'مزایای فروشگاه',
  description: 'چهار کارت مزیت (تنوع، ضمانت، تعمیرات، قیمت) با آیکون؛ در سربرگ صفحه یا بالای پاورقی.',
  category: 'content',
  slots: ['page', 'footer'],
  component: ServicesStrip,
  settings: { spacing: 'sm' },
  fields: [
    {
      key: 'items',
      label: 'مزایا',
      type: 'list',
      itemLabel: 'مزیت',
      maxItems: 4,
      fields: [
        {
          key: 'icon',
          label: 'آیکون',
          type: 'select',
          options: [
            { label: 'گوشی', value: 'smartphone' },
            { label: 'جعبه', value: 'box' },
            { label: 'هندزفری', value: 'earbuds' },
            { label: 'کارت قیمت', value: 'price' },
            { label: 'ارسال', value: 'truck' },
            { label: 'سپر', value: 'shield-check' },
            { label: 'پشتیبانی', value: 'headset' },
            { label: 'هدیه', value: 'gift' },
          ],
        },
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'text', label: 'توضیح', type: 'text' },
      ],
    },
  ],
  defaults: {
    items: [
      { icon: 'smartphone', title: 'تنوع بی‌نظیر', text: 'آخرین مدل‌های روز دنیا در یک نگاه' },
      { icon: 'box', title: 'ضمانت کالا', text: 'ضمانت بازگشت کالای اصل تا ۷ روز' },
      { icon: 'earbuds', title: 'تعمیرات تخصصی', text: 'پشتیبانی و خدمات پس از فروش حرفه‌ای' },
      { icon: 'price', title: 'قیمت منصفانه', text: 'به‌روزترین قیمت‌ها با تخفیف ویژه' },
    ],
  },
})
