import { defineBlock } from '@templates/core'
import ContactInfo from './ContactInfo.vue'

export interface ContactInfoProps {
  title: string
  items: Array<{ icon: 'phone' | 'mail' | 'map-pin' | 'clock'; title: string; value: string; href?: string }>
}

export default defineBlock<ContactInfoProps>({
  type: 'contact-info',
  label: 'راه‌های ارتباطی',
  description: 'کارت‌های تلفن، ایمیل، نشانی و ساعت کاری.',
  category: 'content',
  component: ContactInfo,
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    {
      key: 'items',
      label: 'موارد',
      type: 'list',
      itemLabel: 'مورد',
      maxItems: 4,
      fields: [
        { key: 'icon', label: 'آیکون', type: 'select', options: [{ label: 'تلفن', value: 'phone' }, { label: 'ایمیل', value: 'mail' }, { label: 'نشانی', value: 'map-pin' }, { label: 'ساعت', value: 'clock' }] },
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'value', label: 'مقدار', type: 'text' },
        { key: 'href', label: 'لینک', type: 'link' },
      ],
    },
  ],
  defaults: {
    title: '**ارتباط** با ما',
    items: [
      { icon: 'phone', title: 'تلفن', value: '۰۶۱-۳۳۳۳ ۴۴۴۴', href: 'tel:06133334444' },
      { icon: 'mail', title: 'ایمیل', value: 'info@eyeshop.ir', href: 'mailto:info@eyeshop.ir' },
      { icon: 'map-pin', title: 'نشانی', value: 'اهواز، کیانپارس، خیابان ۷ غربی' },
      { icon: 'clock', title: 'ساعت کاری', value: 'شنبه تا پنجشنبه ۹ تا ۲۱' },
    ],
  },
})
