import { defineBlock } from '@templates/core'
import FeatureStrip from './FeatureStrip.vue'

export type FeatureIcon = 'feature-original' | 'feature-expiry' | 'feature-advice' | 'feature-discount' | 'shield-check' | 'truck' | 'headset' | 'pill'

export interface FeatureStripProps {
  items: Array<{ icon: FeatureIcon; title: string; text: string; href: string }>
}

export default defineBlock<FeatureStripProps>({
  type: 'feature-strip',
  label: 'نوار ویژگی‌ها',
  description: 'چهار ویژگی داروخانه با آیکون خطی نعنایی، عنوان و توضیح کوتاه؛ با خط جداکننده میان آن‌ها.',
  category: 'content',
  component: FeatureStrip,
  settings: { spacing: 'md' },
  fields: [
    {
      key: 'items',
      label: 'ویژگی‌ها',
      type: 'list',
      itemLabel: 'ویژگی',
      maxItems: 4,
      fields: [
        {
          key: 'icon',
          label: 'آیکون',
          type: 'select',
          options: [
            { label: 'نشان اصالت', value: 'feature-original' },
            { label: 'ساعت شنی', value: 'feature-expiry' },
            { label: 'هدست مشاوره', value: 'feature-advice' },
            { label: 'برچسب تخفیف', value: 'feature-discount' },
            { label: 'سپر', value: 'shield-check' },
            { label: 'ارسال', value: 'truck' },
            { label: 'پشتیبانی', value: 'headset' },
            { label: 'کپسول', value: 'pill' },
          ],
        },
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'text', label: 'توضیح', type: 'text' },
        { key: 'href', label: 'لینک (اختیاری)', type: 'link' },
      ],
    },
  ],
  defaults: {
    items: [
      { icon: 'feature-original', title: 'ضمانت اصالت کالا', text: 'داروها و محصولات کاملاً اصل می‌باشند.', href: '/about#licenses' },
      { icon: 'feature-expiry', title: 'دارای تاریخ انقضا معتبر', text: 'اطمینان از کیفیت و استاندارد محصولات', href: '' },
      { icon: 'feature-advice', title: 'مشاوره تخصصی', text: 'پشتیبانی و راهنمایی سریع با ما', href: '/services#consult' },
      { icon: 'feature-discount', title: 'تخفیف‌های ویژه', text: 'هر روز تخفیف‌های شگفت‌انگیز', href: '/shop?off=1&sort=discount' },
    ],
  },
})
