import { defineBlock } from '@templates/core'
import SiteHeader from './SiteHeader.vue'

export interface NavLink {
  label: string
  href: string
}

export type QuickIcon = 'offer-badge' | 'fire' | 'gift' | 'discount' | 'truck' | 'star'

export interface SiteHeaderProps {
  logo: string
  brand: string
  /** the design leaves room at the start of the top row; the logo sits there */
  showLogo: boolean
  links: NavLink[]
  searchPlaceholder: string
  categoriesLabel: string
  quickLinks: Array<NavLink & { icon: QuickIcon }>
  contacts: Array<{ label: string; value: string; icon: 'headset' | 'phone-call' }>
  cartHref: string
  accountHref: string
  wishlistHref: string
  compareHref: string
}

export default defineBlock<SiteHeaderProps>({
  type: 'site-header',
  label: 'سربرگ فروشگاه',
  description: 'منوی اصلی، جستجوی زنده، حساب کاربری و سبد خرید؛ ردیف دوم با منوی دسته‌بندی‌ها، لینک‌های ویژه و تلفن پشتیبانی.',
  category: 'header',
  slots: ['header'],
  component: SiteHeader,
  settings: { spacing: 'none' },
  fields: [
    { key: 'showLogo', label: 'نمایش لوگو', type: 'boolean' },
    { key: 'logo', label: 'لوگو (اختیاری)', type: 'image', help: 'خالی باشد، نام فروشگاه به‌صورت نوشتاری نمایش داده می‌شود' },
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
    { key: 'categoriesLabel', label: 'عنوان منوی دسته‌بندی', type: 'text' },
    {
      key: 'quickLinks',
      label: 'لینک‌های ویژه (ردیف دوم)',
      type: 'list',
      itemLabel: 'لینک',
      maxItems: 4,
      fields: [
        { key: 'label', label: 'عنوان', type: 'text' },
        { key: 'href', label: 'آدرس', type: 'link' },
        {
          key: 'icon',
          label: 'آیکون',
          type: 'select',
          options: [
            { label: 'نشان تخفیف', value: 'offer-badge' },
            { label: 'شعله', value: 'fire' },
            { label: 'هدیه', value: 'gift' },
            { label: 'برچسب', value: 'discount' },
            { label: 'ارسال', value: 'truck' },
            { label: 'ستاره', value: 'star' },
          ],
        },
      ],
    },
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
    { key: 'cartHref', label: 'لینک سبد خرید', type: 'link' },
    { key: 'accountHref', label: 'لینک ورود / حساب', type: 'link' },
    { key: 'wishlistHref', label: 'لینک علاقه‌مندی‌ها', type: 'link' },
    { key: 'compareHref', label: 'لینک مقایسه', type: 'link' },
  ],
  defaults: {
    logo: '',
    brand: 'همه‌کالا',
    showLogo: true,
    links: [
      { label: 'صفحه اصلی', href: '/' },
      { label: 'فروشگاه', href: '/shop' },
      { label: 'سوالات متداول', href: '/faq' },
      { label: 'درباره ما', href: '/about' },
      { label: 'تماس با ما', href: '/contact' },
    ],
    searchPlaceholder: 'نام محصول، دسته بندی...',
    categoriesLabel: 'دسته بندی محصولات',
    quickLinks: [
      { label: 'شگفت انگیز', href: '/#amazing', icon: 'offer-badge' },
      { label: 'پرفروش‌ترین‌ها', href: '/shop?sort=sold', icon: 'fire' },
      { label: 'تخفیف‌ها و پیشنهادات', href: '/shop?off=1&sort=discount', icon: 'gift' },
    ],
    contacts: [
      { label: 'پشتیبانی', value: '۰۲۱۶۶۵۵۲۲۱', icon: 'headset' },
      { label: 'تماس با ما', value: '۰۲۱۶۶۵۵۲۲۱', icon: 'phone-call' },
    ],
    cartHref: '/cart',
    accountHref: '/login',
    wishlistHref: '/wishlist',
    compareHref: '/compare',
  },
})
