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
  description: 'کارت‌های تلفن، ایمیل و ساعت کاری کنار نقشهٔ داروخانه.',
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
      { icon: 'phone-call', title: 'تلفن داروخانه', value: '۰۷۱-۳۲۴۴۸۲۱۴', href: 'tel:07132448214' },
      { icon: 'whatsapp', title: 'مشاورهٔ واتساپ', value: '۰۹۱۷۰۰۰۰۲۱۴', href: 'https://wa.me/' },
      { icon: 'mail', title: 'ایمیل', value: 'info@narvan-pharmacy.example', href: 'mailto:info@narvan-pharmacy.example' },
      { icon: 'clock', title: 'ساعت کاری', value: 'داروخانه شبانه‌روزی؛ مشاوره ۸ صبح تا ۱۲ شب', href: '' },
    ],
    mapImage: '/media/contact/map.svg',
    mapLink: '',
    address: 'شیراز، خیابان نمونه، نبش کوچهٔ ۱۲، ساختمان نارون، طبقهٔ همکف',
  },
})
