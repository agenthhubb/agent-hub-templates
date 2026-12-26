import { defineBlock } from '@templates/core'
import SiteHeader from './SiteHeader.vue'

export interface SiteHeaderProps {
  brand: string
  logo: string
  links: Array<{ label: string; href: string }>
  ctaLabel: string
  ctaHref: string
  modeSwitch: boolean
  backdrop: boolean
}

export default defineBlock<SiteHeaderProps>({
  type: 'site-header',
  label: 'سربرگ سایت',
  description: 'نوار چسبان با منو، کلید روز و شب و دکمهٔ خرید. در موبایل منوی تمام‌صفحه دارد.',
  category: 'header',
  slots: ['header'],
  component: SiteHeader,
  settings: { spacing: 'none' },
  fields: [
    { key: 'brand', label: 'نام برند', type: 'richtext', help: 'بخش میان ** رنگی می‌شود' },
    { key: 'logo', label: 'لوگو', type: 'image', help: 'خالی = نشان پیش‌فرض' },
    { key: 'links', label: 'لینک‌های منو', type: 'list', itemLabel: 'لینک', maxItems: 6, fields: [{ key: 'label', label: 'متن', type: 'text' }, { key: 'href', label: 'لینک', type: 'link' }] },
    { key: 'ctaLabel', label: 'متن دکمه', type: 'text' },
    { key: 'ctaHref', label: 'لینک دکمه', type: 'link' },
    { key: 'modeSwitch', label: 'کلید روز و شب', type: 'boolean' },
    { key: 'backdrop', label: 'خط‌ها و شکل‌های پس‌زمینه', type: 'boolean' },
  ],
  defaults: {
    brand: 'تار**وپود**',
    logo: '',
    links: [
      { label: 'سایت‌های آماده', href: '/#demos' },
      { label: 'ویدئوها', href: '/#videos' },
      { label: 'امکانات', href: '/#features' },
      { label: 'پرسش‌ها', href: '/#faq' },
    ],
    ctaLabel: 'خرید قالب',
    ctaHref: '/buy',
    modeSwitch: true,
    backdrop: true,
  },
})
