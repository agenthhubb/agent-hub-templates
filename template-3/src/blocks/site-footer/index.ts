import { defineBlock } from '@templates/core'
import SiteFooter from './SiteFooter.vue'

export interface FooterColumn {
  title: string
  links: Array<{ label: string; href: string }>
}

export interface SiteFooterProps {
  supportLabel: string
  phones: Array<{ value: string }>
  hours: string
  socials: Array<{ icon: 'whatsapp' | 'telegram' | 'instagram'; label: string; href: string }>
  columns: FooterColumn[]
  trust: Array<{ image: string; label: string; href: string }>
  logo: string
  brand: string
  about: string
  copyright: string
}

export default defineBlock<SiteFooterProps>({
  type: 'site-footer',
  label: 'پاورقی فروشگاه',
  description: 'نوار طوسی تلفن پشتیبانی و شبکه‌های اجتماعی با دکمهٔ «بازگشت به بالا»، پنل قرمز ستون‌های لینک، نمادهای اعتماد، لوگو و معرفی.',
  category: 'footer',
  slots: ['footer'],
  component: SiteFooter,
  settings: { spacing: 'none' },
  fields: [
    { key: 'supportLabel', label: 'عنوان تلفن پشتیبانی', type: 'text' },
    { key: 'phones', label: 'شماره‌ها', type: 'list', itemLabel: 'شماره', maxItems: 3, fields: [{ key: 'value', label: 'شماره', type: 'text' }] },
    { key: 'hours', label: 'ساعات پاسخگویی', type: 'text' },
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
        { key: 'links', label: 'لینک‌ها', type: 'list', itemLabel: 'لینک', maxItems: 12, fields: [{ key: 'label', label: 'عنوان', type: 'text' }, { key: 'href', label: 'آدرس', type: 'link' }] },
      ],
    },
    {
      key: 'trust',
      label: 'نمادهای اعتماد',
      type: 'list',
      itemLabel: 'نماد',
      maxItems: 3,
      fields: [
        { key: 'image', label: 'تصویر', type: 'image', help: 'کد رسمی نماد را از اینماد / ساماندهی بگیرید' },
        { key: 'label', label: 'نام', type: 'text' },
        { key: 'href', label: 'لینک', type: 'link' },
      ],
    },
    { key: 'logo', label: 'لوگو (اختیاری)', type: 'image' },
    { key: 'brand', label: 'نام فروشگاه', type: 'text' },
    { key: 'about', label: 'معرفی کوتاه', type: 'textarea' },
    { key: 'copyright', label: 'متن کپی‌رایت', type: 'text', help: 'خالی = نمایش داده نمی‌شود' },
  ],
  defaults: {
    supportLabel: 'تلفن پشتیبانی',
    phones: [{ value: '۰۲۱ - ۲۲۵۶۳۲۰' }, { value: '۰۲۱ - ۲۲۵۶۳۲۱' }],
    hours: '۷ روز هفته، ۲۴ ساعته پاسخگوی شما هستیم',
    socials: [
      { icon: 'whatsapp', label: 'واتساپ', href: 'https://wa.me/' },
      { icon: 'telegram', label: 'تلگرام', href: 'https://t.me/' },
      { icon: 'instagram', label: 'اینستاگرام', href: 'https://instagram.com/' },
    ],
    columns: [
      {
        title: 'راهنمای مشتریان',
        links: [
          { label: 'نحوه ثبت سفارش', href: '/faq#faq-order' },
          { label: 'روش‌های پرداخت', href: '/faq#faq-payment' },
          { label: 'شرایط بازگشت کالا', href: '/faq#faq-return' },
          { label: 'پرسش‌های متداول', href: '/faq' },
        ],
      },
      {
        title: 'دسته‌بندی محصولات',
        links: [
          { label: 'موبایل', href: '/shop/mobile' },
          { label: 'لپ‌تاپ', href: '/shop/laptop' },
          { label: 'لوازم آشپزخانه', href: '/shop/home' },
          { label: 'دوربین', href: '/shop/camera' },
          { label: 'اکسسوری', href: '/shop/accessories' },
          { label: 'پوشاک', href: '/shop/fashion' },
          { label: 'کامپیوتر', href: '/shop/computer' },
          { label: 'آرایشی و بهداشتی', href: '/shop/beauty' },
          { label: 'تخفیف‌ها', href: '/shop?off=1&sort=discount' },
          { label: 'جدیدترین‌ها', href: '/shop?sort=newest' },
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
    ],
    trust: [
      { image: '/media/trust/seal.svg', label: 'نماد اعتماد الکترونیکی', href: '/about' },
      { image: '/media/trust/seal.svg', label: 'نشان ساماندهی', href: '/about' },
    ],
    logo: '',
    brand: 'همه‌کالا',
    about:
      'همه‌کالا فروشگاه اینترنتی همهٔ نیازهای روزمرهٔ شماست؛ از موبایل، لپ‌تاپ و دوربین تا پوشاک، لوازم آشپزخانه و آرایشی. همهٔ کالاها اصل و با ضمانت بازگشت ۷ روزه‌اند و سفارش‌ها در تهران همان روز و در سایر شهرها ۱ تا ۳ روز کاری تحویل داده می‌شوند. اگر پیش از خرید سؤالی دارید، کارشناسان ما هر روز هفته پاسخگوی شما هستند.',
    copyright: '',
  },
})
