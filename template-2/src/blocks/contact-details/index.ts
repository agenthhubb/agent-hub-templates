import { defineBlock } from '@templates/core'
import ContactDetails from './ContactDetails.vue'

export interface ContactCard {
  icon: 'phone-call' | 'mail' | 'map-pin' | 'clock' | 'whatsapp' | 'telegram'
  title: string
  value: string
  href: string
}

export interface ContactDetailsProps {
  cards: ContactCard[]
  mapImage: string
  mapLink: string
  address: string
}

export default defineBlock<ContactDetailsProps>({
  type: 'contact-details',
  label: 'راه‌های ارتباطی',
  description: 'کارت‌های تلفن، ایمیل، نشانی و ساعت کاری کنار نقشهٔ فروشگاه.',
  category: 'content',
  component: ContactDetails,
  fields: [
    {
      key: 'cards',
      label: 'کارت‌ها',
      type: 'list',
      itemLabel: 'کارت',
      maxItems: 6,
      fields: [
        { key: 'icon', label: 'آیکون', type: 'select', options: [{ label: 'تلفن', value: 'phone-call' }, { label: 'ایمیل', value: 'mail' }, { label: 'نشانی', value: 'map-pin' }, { label: 'ساعت', value: 'clock' }, { label: 'واتساپ', value: 'whatsapp' }, { label: 'تلگرام', value: 'telegram' }] },
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'value', label: 'مقدار', type: 'text' },
        { key: 'href', label: 'لینک', type: 'link', help: 'tel:، mailto: یا آدرس؛ خالی = بدون لینک' },
      ],
    },
    { key: 'mapImage', label: 'تصویر نقشه', type: 'image' },
    { key: 'mapLink', label: 'لینک مسیریابی', type: 'link' },
    { key: 'address', label: 'نشانی روی نقشه', type: 'textarea' },
  ],
  defaults: {
    cards: [
      { icon: 'phone-call', title: 'تلفن فروشگاه', value: '۰۲۱-۳۴۲۹۷۴۵', href: 'tel:0213429745' },
      { icon: 'whatsapp', title: 'پشتیبانی واتساپ', value: '۰۹۱۲۶۶۶۸۶۳۹', href: 'https://wa.me/989126668639' },
      { icon: 'mail', title: 'ایمیل', value: 'info@mobilemarket.com', href: 'mailto:info@mobilemarket.com' },
      { icon: 'clock', title: 'ساعت کاری', value: 'شنبه تا پنجشنبه ۹ تا ۲۱', href: '' },
    ],
    mapImage: '/media/contact/map.svg',
    mapLink: '',
    address: 'تهران، اتوبان شرق، دانشگاه علوم پزشکی ایران، شرکت ارزش آفرینان مسیر نو',
  },
})
