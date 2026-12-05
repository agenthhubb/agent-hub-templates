import { defineBlock } from '@templates/core'
import SiteFooter from './SiteFooter.vue'

export interface SiteFooterProps {
  logo: string
  brand: string
  about: string
  trustImage: string
  trustHref: string
  rating: number
  ratingLabel: string
  linksTitle: string
  links: Array<{ label: string; href: string }>
  contactTitle: string
  address: string
  phone: string
  email: string
  mapImage: string
  mapLink: string
  copyright: string
}

export default defineBlock<SiteFooterProps>({
  type: 'site-footer',
  label: 'پاورقی فروشگاه',
  description: 'لوگو و معرفی، نماد اعتماد و امتیاز، لینک‌های مهم، اطلاعات تماس با نقشه و نوار پایانی.',
  category: 'footer',
  slots: ['footer'],
  component: SiteFooter,
  settings: { spacing: 'none' },
  fields: [
    { key: 'logo', label: 'لوگو (اختیاری)', type: 'image' },
    { key: 'brand', label: 'نام فروشگاه', type: 'text' },
    { key: 'about', label: 'معرفی کوتاه', type: 'textarea' },
    { key: 'trustImage', label: 'تصویر نماد اعتماد', type: 'image', help: 'کد رسمی نماد را از اینماد بگیرید' },
    { key: 'trustHref', label: 'لینک نماد اعتماد', type: 'link' },
    { key: 'rating', label: 'امتیاز فروشگاه', type: 'number', min: 0, max: 5, step: 0.1 },
    { key: 'ratingLabel', label: 'متن امتیاز', type: 'text' },
    { key: 'linksTitle', label: 'عنوان لینک‌ها', type: 'text' },
    { key: 'links', label: 'لینک‌های مهم', type: 'list', itemLabel: 'لینک', maxItems: 10, fields: [{ key: 'label', label: 'عنوان', type: 'text' }, { key: 'href', label: 'آدرس', type: 'link' }] },
    { key: 'contactTitle', label: 'عنوان تماس', type: 'text' },
    { key: 'address', label: 'آدرس', type: 'textarea' },
    { key: 'phone', label: 'تلفن', type: 'text' },
    { key: 'email', label: 'ایمیل', type: 'text' },
    { key: 'mapImage', label: 'تصویر نقشه', type: 'image' },
    { key: 'mapLink', label: 'لینک مسیریابی', type: 'link' },
    { key: 'copyright', label: 'متن کپی‌رایت', type: 'text' },
  ],
  defaults: {
    logo: '',
    brand: 'موبایل‌مارکت',
    about: 'چه دنبال گجت‌های مدرن باشی، چه به ابزارهای ساده و کاربردی علاقه‌مند باشی، ما در موبایل‌مارکت دقیقاً همون چیزی رو داریم که به سبک زندگیت میاد. ما اینجاییم تا با پشتیبانی دقیق، تجربه‌ای مطمئن و لذت‌بخش از خرید تکنولوژی رو برات رقم بزنیم.',
    trustImage: '/media/trust/seal.svg',
    trustHref: '/about',
    rating: 4.6,
    ratingLabel: 'رضایت خریداران',
    linksTitle: 'لینک های مهم',
    links: [
      { label: 'برندها', href: '/shop' },
      { label: 'گوشی موبایل', href: '/shop/mobile' },
      { label: 'لوازم جانبی', href: '/shop/accessories' },
      { label: 'تبلت', href: '/shop/tablet' },
      { label: 'ساعت هوشمند', href: '/shop/smartwatch' },
      { label: 'هدفون', href: '/shop/headphones' },
      { label: 'مقالات', href: '/blog' },
      { label: 'سوالات متداول', href: '/faq' },
      { label: 'قوانین و مقررات', href: '/terms' },
      { label: 'تماس با ما', href: '/contact' },
    ],
    contactTitle: 'تماس با ما',
    address: 'تهران، اتوبان شرق، دانشگاه علوم پزشکی ایران، شرکت ارزش آفرینان مسیر نو',
    phone: '۰۹۱۳۷۷۵۷۶۸۶',
    email: 'info@mobilemarket.com',
    mapImage: '/media/contact/map.svg',
    mapLink: '/contact',
    copyright: 'تمام حقوق این وب‌سایت برای موبایل‌مارکت محفوظ است.',
  },
})
