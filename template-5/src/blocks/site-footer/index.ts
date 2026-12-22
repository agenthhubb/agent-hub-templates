import { defineBlock } from '@templates/core'
import SiteFooter from './SiteFooter.vue'

export interface FooterColumn {
  title: string
  links: Array<{ label: string; href: string }>
}

export interface SiteFooterProps {
  logo: string
  brand: string
  brandLatin: string
  about: string
  address: string
  phone: string
  email: string
  columns: FooterColumn[]
  trust: Array<{ image: string; label: string; href: string }>
  socialsTitle: string
  socials: Array<{ icon: 'instagram' | 'telegram' | 'whatsapp' | 'linkedin' | 'reel'; label: string; href: string }>
  copyright: string
  credit: string
  backToTop: string
}

const linkFields = [
  { key: 'label', label: 'عنوان', type: 'text' as const },
  { key: 'href', label: 'آدرس', type: 'link' as const },
]

export default defineBlock<SiteFooterProps>({
  type: 'site-footer',
  label: 'پاورقی داروخانه',
  description: 'پنل خاکستری با دکمهٔ سبز «بازگشت به بالا» در فرورفتگی لبهٔ بالا؛ معرفی و راه‌های تماس، ستون‌های لینک، نمادهای اعتماد، شبکه‌های اجتماعی و کپی‌رایت.',
  category: 'footer',
  slots: ['footer'],
  component: SiteFooter,
  settings: { spacing: 'none' },
  fields: [
    { key: 'logo', label: 'لوگو (اختیاری)', type: 'image' },
    { key: 'brand', label: 'نام داروخانه', type: 'text' },
    { key: 'brandLatin', label: 'نام لاتین', type: 'text' },
    { key: 'about', label: 'معرفی کوتاه', type: 'textarea' },
    { key: 'address', label: 'نشانی', type: 'text' },
    { key: 'phone', label: 'تلفن', type: 'text' },
    { key: 'email', label: 'ایمیل', type: 'text' },
    {
      key: 'columns',
      label: 'ستون‌های لینک',
      type: 'list',
      itemLabel: 'ستون',
      maxItems: 3,
      fields: [
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'links', label: 'لینک‌ها', type: 'list', itemLabel: 'لینک', maxItems: 8, fields: linkFields },
      ],
    },
    {
      key: 'trust',
      label: 'نمادهای اعتماد',
      type: 'list',
      itemLabel: 'نماد',
      maxItems: 4,
      fields: [
        { key: 'image', label: 'تصویر', type: 'image' },
        { key: 'label', label: 'عنوان', type: 'text' },
        { key: 'href', label: 'لینک', type: 'link' },
      ],
    },
    { key: 'socialsTitle', label: 'عنوان شبکه‌های اجتماعی', type: 'text' },
    {
      key: 'socials',
      label: 'شبکه‌های اجتماعی',
      type: 'list',
      itemLabel: 'شبکه',
      maxItems: 5,
      fields: [
        {
          key: 'icon',
          label: 'آیکون',
          type: 'select',
          options: [
            { label: 'تلگرام', value: 'telegram' },
            { label: 'واتساپ', value: 'whatsapp' },
            { label: 'اینستاگرام', value: 'instagram' },
            { label: 'لینکدین', value: 'linkedin' },
            { label: 'آپارات / ویدیو', value: 'reel' },
          ],
        },
        { key: 'label', label: 'عنوان', type: 'text' },
        { key: 'href', label: 'لینک', type: 'link' },
      ],
    },
    { key: 'copyright', label: 'متن کپی‌رایت', type: 'text' },
    { key: 'credit', label: 'متن سازنده', type: 'text' },
    { key: 'backToTop', label: 'برچسب دکمهٔ بالا', type: 'text' },
  ],
  defaults: {
    logo: '',
    brand: 'داروخانه نارون',
    brandLatin: 'Narvan Pharmacy',
    about: 'داروخانه شبانه‌روزی نارون، در قلب شهر، با تکیه بر تیمی از داروسازان متعهد، ارائه‌دهندهٔ خدمات دارویی، مشاوره و مکمل‌های بهداشتی با هدف ارتقای سلامت جامعه است.',
    address: 'شیراز، خیابان نمونه، نبش کوچهٔ ۱۲، ساختمان نارون، طبقهٔ همکف',
    phone: '۰۷۱۳۲۴۴۸۲۱۴',
    email: 'info@narvan-pharmacy.example',
    columns: [
      {
        title: 'مجوزها',
        links: [
          { label: 'مجوز وزارت بهداشت', href: '/about#licenses' },
          { label: 'پروانهٔ تأسیس داروخانه', href: '/about#licenses' },
          { label: 'پروانهٔ کسب داروخانه', href: '/about#licenses' },
          { label: 'جواز فروش اینترنتی اقلام غیردارویی', href: '/about#licenses' },
          { label: 'بیمه‌های طرف قرارداد', href: '/about#insurance' },
        ],
      },
      {
        title: 'راهنمای مشتریان',
        links: [
          { label: 'ضمانت اصالت کالا', href: '/about#licenses' },
          { label: 'شرایط ارسال دارو', href: '/faq#faq-shipping' },
          { label: 'راهنمای خرید و ثبت سفارش', href: '/faq#faq-order' },
          { label: 'شماره حساب‌های ما', href: '/faq#faq-payment' },
          { label: 'قوانین و مقررات', href: '/terms' },
        ],
      },
    ],
    trust: [
      { image: '/media/trust/seal-e.svg', label: 'نماد اعتماد الکترونیکی', href: '/about#licenses' },
      { image: '/media/trust/seal-star.svg', label: 'نشان ساماندهی', href: '/about#licenses' },
      { image: '/media/trust/seal-shield.svg', label: 'اتحادیهٔ کسب‌وکارهای مجازی', href: '/about#licenses' },
    ],
    socialsTitle: 'شبکه‌های اجتماعی',
    socials: [
      { icon: 'telegram', label: 'تلگرام', href: 'https://t.me/' },
      { icon: 'whatsapp', label: 'واتساپ', href: 'https://wa.me/' },
      { icon: 'instagram', label: 'اینستاگرام', href: 'https://instagram.com/' },
      { icon: 'linkedin', label: 'لینکدین', href: 'https://www.linkedin.com/' },
    ],
    copyright: 'کلیهٔ حقوق مادی و معنوی این سایت نزد داروخانه نارون محفوظ است.',
    credit: 'طراحی و توسعهٔ سایت توسط تیم فنی داروخانه نارون',
    backToTop: 'بازگشت به بالای صفحه',
  },
})
