import { defineBlock } from '@templates/core'
import type { NavLink } from '../site-header'
import SiteFooter from './SiteFooter.vue'

export interface SiteFooterProps {
  logo: string
  logoTone: 'ink' | 'original'
  brand: string
  about: string
  columns: Array<{ title: string; links: NavLink[] }>
  contact: { phone: string; email: string; address: string; hours: string }
  socials: Array<{ icon: 'instagram' | 'telegram' | 'whatsapp'; href: string; label: string }>
  copyright: string
}

export default defineBlock<SiteFooterProps>({
  type: 'site-footer',
  label: 'پابرگ فروشگاه',
  description: 'پنل زرد با معرفی، ستون‌های لینک، راه‌های ارتباطی و شبکه‌های اجتماعی.',
  category: 'footer',
  slots: ['footer'],
  component: SiteFooter,
  settings: { surface: 'tint', spacing: 'none' },
  fields: [
    { key: 'logo', label: 'لوگو', type: 'image' },
    { key: 'logoTone', label: 'رنگ لوگو', type: 'select', options: [{ label: 'هم‌رنگ متن (تک‌رنگ)', value: 'ink' }, { label: 'رنگ اصلی فایل', value: 'original' }] },
    { key: 'brand', label: 'نام فروشگاه', type: 'text' },
    { key: 'about', label: 'معرفی کوتاه', type: 'textarea' },
    {
      key: 'columns',
      label: 'ستون‌های لینک',
      type: 'list',
      itemLabel: 'ستون',
      maxItems: 3,
      fields: [
        { key: 'title', label: 'عنوان ستون', type: 'text' },
        { key: 'links', label: 'لینک‌ها', type: 'list', itemLabel: 'لینک', fields: [{ key: 'label', label: 'عنوان', type: 'text' }, { key: 'href', label: 'آدرس', type: 'link' }] },
      ],
    },
    { key: 'contact.phone', label: 'تلفن', type: 'text' },
    { key: 'contact.email', label: 'ایمیل', type: 'text' },
    { key: 'contact.address', label: 'نشانی', type: 'textarea' },
    { key: 'contact.hours', label: 'ساعت کاری', type: 'text' },
    {
      key: 'socials',
      label: 'شبکه‌های اجتماعی',
      type: 'list',
      itemLabel: 'شبکه',
      fields: [
        { key: 'icon', label: 'شبکه', type: 'select', options: [{ label: 'اینستاگرام', value: 'instagram' }, { label: 'تلگرام', value: 'telegram' }, { label: 'واتساپ', value: 'whatsapp' }] },
        { key: 'href', label: 'لینک', type: 'link' },
        { key: 'label', label: 'عنوان', type: 'text' },
      ],
    },
    { key: 'copyright', label: 'متن کپی‌رایت', type: 'text' },
  ],
  defaults: {
    logo: '/media/brand/logo.svg',
    logoTone: 'ink',
    brand: 'آی شاپ',
    about: 'مرکز تخصصی بینایی سنجی، عینک طبی و آفتابی و لنز چشم؛ با ضمانت اصالت کالا و ارسال به سراسر کشور.',
    columns: [
      {
        title: 'دسترسی سریع',
        links: [
          { label: 'درباره ما', href: '/about' },
          { label: 'تماس با ما', href: '/contact' },
          { label: 'مجله آی شاپ', href: '/blog' },
          { label: 'سوالات متداول', href: '/eye-exam#faq' },
          { label: 'علاقه‌مندی‌ها', href: '/wishlist' },
        ],
      },
      {
        title: 'دسته بندی ها',
        links: [
          { label: 'عینک آفتابی', href: '/shop/sunglasses' },
          { label: 'عینک طبی', href: '/shop/eyeglasses' },
          { label: 'لنز چشم', href: '/shop/contact-lenses' },
          { label: 'اکسسوری و لوازم جانبی', href: '/shop/accessories' },
        ],
      },
    ],
    contact: {
      phone: '۰۶۱-۳۳۳۳ ۴۴۴۴',
      email: 'info@eyeshop.ir',
      address: 'اهواز، کیانپارس، خیابان ۷ غربی، پلاک ۲۱',
      hours: 'شنبه تا پنجشنبه ۹ تا ۲۱',
    },
    socials: [
      { icon: 'instagram', href: 'https://instagram.com', label: 'اینستاگرام' },
      { icon: 'telegram', href: 'https://t.me', label: 'تلگرام' },
      { icon: 'whatsapp', href: 'https://wa.me', label: 'واتساپ' },
    ],
    copyright: 'تمامی حقوق این وب‌سایت متعلق به آی شاپ است.',
  },
})
