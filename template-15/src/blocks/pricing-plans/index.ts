import { defineBlock } from '@templates/core'
import PricingPlans from './PricingPlans.vue'

export interface PricingPlansProps {
  badge: string
  title: string
  /** the page's main heading (h1) */
  pageTitle: boolean
  text: string
  /** adds the monthly / yearly switch */
  showYearly: boolean
  yearlyDiscount: number
  popularLabel: string
  plans: Array<{ icon: string; name: string; text: string; price: number; features: string; buttonLabel: string; buttonHref: string; featured: boolean }>
  footNote: string
  footLabel: string
  footHref: string
}

export default defineBlock<PricingPlansProps>({
  type: 'pricing-plans',
  label: 'طرح‌های قیمت',
  description: 'کارت‌های قیمت با طرح برگزیده، کلید ماهانه/سالانهٔ اختیاری و لینک مقایسه.',
  category: 'commerce',
  component: PricingPlans,
  settings: { spacing: 'none' },
  fields: [
    { key: 'badge', label: 'برچسب', type: 'text' },
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'pageTitle', label: 'عنوان اصلی صفحه است', type: 'boolean', help: 'برای صفحه‌ای که سربرگ جدا ندارد' },
    { key: 'text', label: 'توضیح', type: 'text' },
    { key: 'showYearly', label: 'کلید ماهانه / سالانه', type: 'boolean' },
    { key: 'yearlyDiscount', label: 'تخفیف سالانه (درصد)', type: 'number', min: 0, max: 60 },
    { key: 'popularLabel', label: 'برچسب طرح برگزیده', type: 'text' },
    {
      key: 'plans', label: 'طرح‌ها', type: 'list', itemLabel: 'طرح', maxItems: 4,
      fields: [
        { key: 'icon', label: 'آیکون', type: 'icon' },
        { key: 'name', label: 'نام', type: 'text' },
        { key: 'text', label: 'توضیح', type: 'textarea' },
        { key: 'price', label: 'قیمت ماهانه (تومان)', type: 'number', min: 0, help: 'صفر = رایگان، منفی یک = تماس بگیرید' },
        { key: 'features', label: 'امکانات (هر خط یکی)', type: 'textarea' },
        { key: 'buttonLabel', label: 'متن دکمه', type: 'text' },
        { key: 'buttonHref', label: 'لینک دکمه', type: 'link' },
        { key: 'featured', label: 'طرح برگزیده', type: 'boolean' },
      ],
    },
    { key: 'footNote', label: 'متن پایین', type: 'text' },
    { key: 'footLabel', label: 'دکمهٔ پایین', type: 'text' },
    { key: 'footHref', label: 'لینک دکمهٔ پایین', type: 'link' },
  ],
  defaults: {
    badge: 'قیمت‌ها',
    pageTitle: false,
    title: 'از کوچک شروع کنید، **هر وقت خواستید بزرگ شوید**',
    text: 'همهٔ طرح‌ها چهارده روز رایگان‌اند و به کارت بانکی نیاز ندارند.',
    showYearly: false,
    yearlyDiscount: 20,
    popularLabel: 'پرطرفدار',
    plans: [
      { icon: 'sprout', name: 'جوانه', text: 'برای سایت‌های تازه‌کار و فروشگاه‌های یک‌نفره', price: 290000, features: '۲ اپراتور\nگفتگوی نامحدود سایت\nتاریخچهٔ سه‌ماهه\nبرنامهٔ موبایل', buttonLabel: 'شروع با جوانه', buttonHref: '/signup', featured: false },
      { icon: 'rocket', name: 'حرفه‌ای', text: 'برای تیم‌هایی که از گفتگو می‌فروشند', price: 890000, features: '۶ اپراتور\nربات پاسخ‌گو با ۱٬۰۰۰ پاسخ\nهمیار اپراتور\nاتصال به پیام‌رسان‌ها\nگزارش رضایت مشتری', buttonLabel: 'انتخاب حرفه‌ای', buttonHref: '/signup', featured: true },
      { icon: 'crown', name: 'کسب‌وکار', text: 'برای تیم‌های پشتیبانی چندواحدی', price: 2450000, features: '۲۰ اپراتور\nربات با ۵٬۰۰۰ پاسخ\nتقسیم خودکار گفتگو\nپایگاه دانش اختصاصی\nوب‌سرویس کامل', buttonLabel: 'انتخاب کسب‌وکار', buttonHref: '/signup', featured: false },
      { icon: 'building', name: 'سازمانی', text: 'نصب اختصاصی، قرارداد و همراهی پیوسته', price: -1, features: 'اپراتور نامحدود\nسرور اختصاصی\nورود یکپارچهٔ سازمانی\nمدیر حساب جدا\nتوافق‌نامهٔ سطح خدمات', buttonLabel: 'گفتگو با ما', buttonHref: '/contact', featured: false },
    ],
    footNote: 'مطمئن نیستید کدام طرح برای شماست؟',
    footLabel: 'مقایسهٔ کامل طرح‌ها',
    footHref: '/pricing',
  },
})
