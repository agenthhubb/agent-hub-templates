import { defineBlock } from '@templates/core'
import SiteHeader from './SiteHeader.vue'

export interface NavLink {
  label: string
  href: string
}
export interface NavItem extends NavLink {
  /** dropdown links under the item */
  children?: NavLink[]
}
export type SocialIcon = 'instagram' | 'telegram' | 'whatsapp' | 'reel' | 'linkedin'

export interface SiteHeaderProps {
  logo: string
  brand: string
  brandLatin: string
  links: NavItem[]
  categoriesLabel: string
  searchPlaceholder: string
  searchCategoryLabel: string
  socials: Array<{ icon: SocialIcon; label: string; href: string }>
  loginLabel: string
  accountHref: string
  cartHref: string
  wishlistHref: string
}

const socialOptions = [
  { label: 'اینستاگرام', value: 'instagram' },
  { label: 'تلگرام', value: 'telegram' },
  { label: 'واتساپ', value: 'whatsapp' },
  { label: 'آپارات / ویدیو', value: 'reel' },
  { label: 'لینکدین', value: 'linkedin' },
]

export default defineBlock<SiteHeaderProps>({
  type: 'site-header',
  label: 'سربرگ داروخانه',
  description: 'ردیف اول: لوگو، جستجو با انتخاب دسته، علاقه‌مندی، سبد خرید و ورود؛ ردیف دوم: دسته‌بندی محصولات، منوی کشویی و شبکه‌های اجتماعی.',
  category: 'header',
  slots: ['header'],
  component: SiteHeader,
  settings: { spacing: 'none' },
  fields: [
    { key: 'logo', label: 'لوگو (اختیاری)', type: 'image', help: 'خالی باشد، نشان صلیب و برگ با نام داروخانه نمایش داده می‌شود' },
    { key: 'brand', label: 'نام داروخانه', type: 'text' },
    { key: 'brandLatin', label: 'نام لاتین زیر لوگو', type: 'text' },
    {
      key: 'links',
      label: 'منوی اصلی',
      type: 'list',
      itemLabel: 'لینک',
      maxItems: 7,
      fields: [
        { key: 'label', label: 'عنوان', type: 'text' },
        { key: 'href', label: 'آدرس', type: 'link' },
        {
          key: 'children',
          label: 'زیرمنو',
          type: 'list',
          itemLabel: 'لینک',
          maxItems: 6,
          fields: [
            { key: 'label', label: 'عنوان', type: 'text' },
            { key: 'href', label: 'آدرس', type: 'link' },
          ],
        },
      ],
    },
    { key: 'categoriesLabel', label: 'عنوان دکمهٔ دسته‌بندی', type: 'text' },
    { key: 'searchPlaceholder', label: 'متن راهنمای جستجو', type: 'text' },
    { key: 'searchCategoryLabel', label: 'عنوان انتخاب دسته در جستجو', type: 'text' },
    {
      key: 'socials',
      label: 'شبکه‌های اجتماعی',
      type: 'list',
      itemLabel: 'شبکه',
      maxItems: 6,
      fields: [
        { key: 'icon', label: 'آیکون', type: 'select', options: socialOptions },
        { key: 'label', label: 'عنوان', type: 'text' },
        { key: 'href', label: 'لینک', type: 'link' },
      ],
    },
    { key: 'loginLabel', label: 'عنوان دکمهٔ ورود', type: 'text' },
    { key: 'accountHref', label: 'لینک ورود / حساب', type: 'link' },
    { key: 'cartHref', label: 'لینک سبد خرید', type: 'link' },
    { key: 'wishlistHref', label: 'لینک علاقه‌مندی‌ها', type: 'link' },
  ],
  defaults: {
    logo: '',
    brand: 'داروخانه نارون',
    brandLatin: 'Narvan Pharmacy',
    links: [
      { label: 'صفحه اصلی', href: '/' },
      {
        label: 'درباره ما',
        href: '/about',
        children: [
          { label: 'درباره داروخانه', href: '/about' },
          { label: 'مجوزها و افتخارات', href: '/about#licenses' },
          { label: 'نظر مشتریان', href: '/about#reviews' },
        ],
      },
      {
        label: 'خدمات',
        href: '/services',
        children: [
          { label: 'ارسال نسخه آنلاین', href: '/services#prescription' },
          { label: 'مشاوره با داروساز', href: '/services#consult' },
          { label: 'همهٔ خدمات داروخانه', href: '/services' },
        ],
      },
      {
        label: 'راهنمای مشتریان',
        href: '/faq',
        children: [
          { label: 'راهنمای خرید و ثبت سفارش', href: '/faq#faq-order' },
          { label: 'شرایط ارسال دارو', href: '/faq#faq-shipping' },
          { label: 'روش‌های پرداخت', href: '/faq#faq-payment' },
          { label: 'قوانین و مقررات', href: '/terms' },
        ],
      },
      {
        label: 'مجله اینترنتی',
        href: '/blog',
        children: [
          { label: 'همهٔ مقاله‌ها', href: '/blog' },
          { label: 'مراقبت‌های پوستی', href: '/blog?tag=مراقبت‌های پوستی' },
          { label: 'مراقبت‌های مو', href: '/blog?tag=مراقبت‌های مو' },
          { label: 'مکمل‌ها', href: '/blog?tag=مکمل‌ها' },
        ],
      },
      {
        label: 'ارتباط با ما',
        href: '/contact',
        children: [
          { label: 'راه‌های ارتباطی', href: '/contact' },
          { label: 'ارسال پیام', href: '/contact#message' },
          { label: 'پیگیری سفارش', href: '/contact#message' },
        ],
      },
    ],
    categoriesLabel: 'دسته بندی محصولات',
    searchPlaceholder: 'جستجو کنید...',
    searchCategoryLabel: 'انتخاب دسته بندی',
    socials: [
      { icon: 'instagram', label: 'اینستاگرام', href: 'https://instagram.com/' },
      { icon: 'telegram', label: 'تلگرام', href: 'https://t.me/' },
      { icon: 'whatsapp', label: 'واتساپ', href: 'https://wa.me/' },
      { icon: 'reel', label: 'آپارات', href: 'https://www.aparat.com/' },
      { icon: 'linkedin', label: 'لینکدین', href: 'https://www.linkedin.com/' },
    ],
    loginLabel: 'ورود و عضویت',
    accountHref: '/login',
    cartHref: '/cart',
    wishlistHref: '/wishlist',
  },
})
