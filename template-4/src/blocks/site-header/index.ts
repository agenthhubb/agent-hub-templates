import { defineBlock } from '@templates/core'
import SiteHeader from './SiteHeader.vue'

export interface NavLink {
  label: string
  href: string
}

export interface SiteHeaderProps {
  logo: string
  brand: string
  links: NavLink[]
  searchPlaceholder: string
  categoriesLabel: string
  contacts: Array<{ label: string; value: string; icon: 'headset' | 'phone-call' }>
  cartLabel: string
  cartHref: string
  accountHref: string
  wishlistHref: string
  compareHref: string
}

export default defineBlock<SiteHeaderProps>({
  type: 'site-header',
  label: 'سربرگ فروشگاه',
  description: 'لوگو، جستجوی زنده، حساب کاربری و سبد خرید با مبلغ؛ زیر آن نوار سبز منو با دکمهٔ دسته‌بندی‌ها و شماره‌های تماس.',
  category: 'header',
  slots: ['header'],
  component: SiteHeader,
  settings: { spacing: 'none' },
  fields: [
    { key: 'logo', label: 'لوگو (اختیاری)', type: 'image', help: 'خالی باشد، نشان کاج و نام فروشگاه نمایش داده می‌شود' },
    { key: 'brand', label: 'نام فروشگاه', type: 'text' },
    {
      key: 'links',
      label: 'منوی اصلی',
      type: 'list',
      itemLabel: 'لینک',
      maxItems: 7,
      fields: [
        { key: 'label', label: 'عنوان', type: 'text' },
        { key: 'href', label: 'آدرس', type: 'link' },
      ],
    },
    { key: 'searchPlaceholder', label: 'متن راهنمای جستجو', type: 'text' },
    { key: 'categoriesLabel', label: 'عنوان دکمهٔ دسته‌بندی', type: 'text' },
    {
      key: 'contacts',
      label: 'شماره‌های تماس',
      type: 'list',
      itemLabel: 'شماره',
      maxItems: 2,
      fields: [
        { key: 'label', label: 'عنوان', type: 'text' },
        { key: 'value', label: 'شماره', type: 'text' },
        { key: 'icon', label: 'آیکون', type: 'select', options: [{ label: 'هدست', value: 'headset' }, { label: 'تلفن', value: 'phone-call' }] },
      ],
    },
    { key: 'cartLabel', label: 'عنوان سبد خرید', type: 'text' },
    { key: 'cartHref', label: 'لینک سبد خرید', type: 'link' },
    { key: 'accountHref', label: 'لینک ورود / حساب', type: 'link' },
    { key: 'wishlistHref', label: 'لینک علاقه‌مندی‌ها', type: 'link' },
    { key: 'compareHref', label: 'لینک مقایسه', type: 'link' },
  ],
  defaults: {
    logo: '',
    brand: 'کاج‌تک',
    links: [
      { label: 'فروشگاه', href: '/shop' },
      { label: 'سوالات متداول', href: '/faq' },
      { label: 'درباره ما', href: '/about' },
      { label: 'تماس با ما', href: '/contact' },
      { label: 'بلاگ', href: '/blog' },
    ],
    searchPlaceholder: 'نام محصول، دسته بندی...',
    categoriesLabel: 'دسته بندی محصولات',
    contacts: [
      { label: 'پشتیبانی', value: '۰۲۱۶۶۵۵۲۲۱', icon: 'headset' },
      { label: 'تماس با ما', value: '۰۲۱۶۶۵۵۲۲۱', icon: 'phone-call' },
    ],
    cartLabel: 'سبد خرید',
    cartHref: '/cart',
    accountHref: '/login',
    wishlistHref: '/wishlist',
    compareHref: '/compare',
  },
})
