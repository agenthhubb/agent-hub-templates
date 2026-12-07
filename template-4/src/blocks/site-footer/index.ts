import { defineBlock } from '@templates/core'
import SiteFooter from './SiteFooter.vue'

export interface FooterColumn {
  title: string
  links: Array<{ label: string; href: string }>
}

export interface SiteFooterProps {
  socialsLabel: string
  socials: Array<{ icon: 'whatsapp' | 'telegram' | 'instagram'; label: string; href: string }>
  columns: FooterColumn[]
  trust: Array<{ image: string; label: string; href: string }>
  logo: string
  brand: string
  about: string
  address: string
  phones: Array<{ value: string }>
  email: string
  copyright: string
}

export default defineBlock<SiteFooterProps>({
  type: 'site-footer',
  label: 'پاورقی فروشگاه',
  description: 'پنل سبز تیره با زبانهٔ نارنجی شبکه‌های اجتماعی، چهار ستون لینک با نقطهٔ نارنجی، نمادهای اعتماد و کارت سفید لوگو، معرفی و راه‌های تماس.',
  category: 'footer',
  slots: ['footer'],
  component: SiteFooter,
  settings: { spacing: 'none' },
  fields: [
    { key: 'socialsLabel', label: 'عنوان شبکه‌های اجتماعی', type: 'text' },
    {
      key: 'socials',
      label: 'شبکه‌های اجتماعی',
      type: 'list',
      itemLabel: 'شبکه',
      maxItems: 3,
      fields: [
        { key: 'icon', label: 'آیکون', type: 'select', options: [{ label: 'واتساپ', value: 'whatsapp' }, { label: 'تلگرام', value: 'telegram' }, { label: 'اینستاگرام', value: 'instagram' }] },
        { key: 'label', label: 'نام', type: 'text' },
        { key: 'href', label: 'لینک', type: 'link' },
      ],
    },
    {
      key: 'columns',
      label: 'ستون‌های لینک',
      type: 'list',
      itemLabel: 'ستون',
      maxItems: 4,
      fields: [
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'links', label: 'لینک‌ها', type: 'list', itemLabel: 'لینک', maxItems: 8, fields: [{ key: 'label', label: 'عنوان', type: 'text' }, { key: 'href', label: 'آدرس', type: 'link' }] },
      ],
    },
    {
      key: 'trust',
      label: 'نمادهای اعتماد',
      type: 'list',
      itemLabel: 'نماد',
      maxItems: 2,
      fields: [
        { key: 'image', label: 'تصویر', type: 'image', help: 'کد رسمی نماد را از اینماد / ساماندهی بگیرید' },
        { key: 'label', label: 'نام', type: 'text' },
        { key: 'href', label: 'لینک', type: 'link' },
      ],
    },
    { key: 'logo', label: 'لوگو (اختیاری)', type: 'image' },
    { key: 'brand', label: 'نام فروشگاه', type: 'text' },
    { key: 'about', label: 'معرفی کوتاه', type: 'textarea' },
    { key: 'address', label: 'نشانی', type: 'textarea' },
    { key: 'phones', label: 'تلفن‌ها', type: 'list', itemLabel: 'شماره', maxItems: 3, fields: [{ key: 'value', label: 'شماره', type: 'text' }] },
    { key: 'email', label: 'ایمیل', type: 'text' },
    { key: 'copyright', label: 'متن کپی‌رایت', type: 'text', help: 'خالی = نمایش داده نمی‌شود' },
  ],
  defaults: {
    socialsLabel: 'با ما همراه باشید:',
    socials: [
      { icon: 'whatsapp', label: 'واتساپ', href: 'https://wa.me/' },
      { icon: 'telegram', label: 'تلگرام', href: 'https://t.me/' },
      { icon: 'instagram', label: 'اینستاگرام', href: 'https://instagram.com/' },
    ],
    columns: [
      {
        title: 'دسترسی سریع',
        links: [
          { label: 'صفحه اصلی', href: '/' },
          { label: 'فروشگاه', href: '/shop' },
          { label: 'بلاگ', href: '/blog' },
          { label: 'پرسش‌های متداول', href: '/faq' },
        ],
      },
      {
        title: 'محبوب ترین دسته‌بندی ها',
        links: [
          { label: 'نمایشگر', href: '/shop/monitor' },
          { label: 'لپ‌تاپ', href: '/shop/laptop' },
          { label: 'لوازم گیمینگ', href: '/shop/gaming' },
          { label: 'کیس', href: '/shop/case' },
        ],
      },
      {
        title: 'خدمات و پشتیبانی',
        links: [
          { label: 'تماس با ما', href: '/contact' },
          { label: 'درباره ما', href: '/about' },
          { label: 'پیگیری سفارش', href: '/contact#track' },
          { label: 'قوانین و مقررات', href: '/terms' },
        ],
      },
      {
        title: 'راهنمای مشتریان',
        links: [
          { label: 'نحوه ثبت سفارش', href: '/faq#faq-order' },
          { label: 'روش‌های پرداخت', href: '/faq#faq-payment' },
          { label: 'شرایط بازگشت کالا', href: '/faq#faq-return' },
          { label: 'خدمات شبکه', href: '/services' },
        ],
      },
    ],
    trust: [
      { image: '/media/trust/seal.svg', label: 'نماد اعتماد الکترونیکی', href: '/about' },
      { image: '/media/trust/seal.svg', label: 'نشان ساماندهی', href: '/about' },
    ],
    logo: '',
    brand: 'کاج‌تک',
    about:
      'کاج‌تک فروشگاه تخصصی کامپیوتر، گیمینگ و تجهیزات شبکه است؛ از قطعات و لپ‌تاپ تا کنسول، لوازم جانبی و راهکارهای شبکه برای خانه و سازمان. همهٔ کالاها اصل و با گارانتی معتبر عرضه می‌شوند و کارشناسان ما پیش از خرید، در انتخاب و سازگاری قطعات کنار شما هستند.',
    address: 'تهران، خیابان ولیعصر، بالاتر از پارک ساعی، مجتمع تجاری کاج، طبقهٔ سوم',
    phones: [{ value: '۰۲۱۵۵۲۲۸۸۵' }, { value: '۰۲۱۵۵۲۲۸۸۶' }],
    email: 'info@kajtech.example',
    copyright: '',
  },
})
