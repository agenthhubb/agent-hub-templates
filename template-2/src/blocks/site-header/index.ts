import { defineBlock } from '@templates/core'
import SiteHeader from './SiteHeader.vue'

export interface NavLink {
  label: string
  href: string
}

export interface MenuLink extends NavLink {
  /** `brands` opens the brand list, `none` is a plain link */
  dropdown?: 'none' | 'brands'
}

export interface Notice {
  title: string
  text: string
  time: string
  href: string
}

export interface SiteHeaderProps {
  logo: string
  brand: string
  phone: string
  socials: Array<{ icon: 'instagram' | 'telegram' | 'whatsapp'; label: string; href: string }>
  searchPlaceholder: string
  categoriesLabel: string
  links: MenuLink[]
  discounts: NavLink
  cartLabel: string
  cartHref: string
  wishlistHref: string
  compareHref: string
  accountHref: string
  notices: Notice[]
}

export default defineBlock<SiteHeaderProps>({
  type: 'site-header',
  label: 'سربرگ فروشگاه',
  description: 'نوار تماس و شبکه‌های اجتماعی، لوگو، جستجوی زنده، اعلان‌ها، مقایسه، علاقه‌مندی، حساب و سبد خرید؛ منوی دسته‌بندی‌ها و برندها.',
  category: 'header',
  slots: ['header'],
  component: SiteHeader,
  settings: { spacing: 'none' },
  fields: [
    { key: 'logo', label: 'لوگو (اختیاری)', type: 'image', help: 'خالی باشد، نام فروشگاه به‌صورت نوشتاری نمایش داده می‌شود' },
    { key: 'brand', label: 'نام فروشگاه', type: 'text' },
    { key: 'phone', label: 'تلفن', type: 'text' },
    {
      key: 'socials',
      label: 'شبکه‌های اجتماعی',
      type: 'list',
      itemLabel: 'شبکه',
      maxItems: 4,
      fields: [
        { key: 'icon', label: 'آیکون', type: 'select', options: [{ label: 'اینستاگرام', value: 'instagram' }, { label: 'تلگرام', value: 'telegram' }, { label: 'واتساپ', value: 'whatsapp' }] },
        { key: 'label', label: 'نام', type: 'text' },
        { key: 'href', label: 'لینک', type: 'link' },
      ],
    },
    { key: 'searchPlaceholder', label: 'متن راهنمای جستجو', type: 'text' },
    { key: 'categoriesLabel', label: 'عنوان منوی دسته‌بندی', type: 'text' },
    {
      key: 'links',
      label: 'منو',
      type: 'list',
      itemLabel: 'لینک',
      maxItems: 9,
      fields: [
        { key: 'label', label: 'عنوان', type: 'text' },
        { key: 'href', label: 'آدرس', type: 'link' },
        { key: 'dropdown', label: 'زیرمنو', type: 'select', options: [{ label: 'ندارد', value: 'none' }, { label: 'فهرست برندها', value: 'brands' }] },
      ],
    },
    { key: 'discounts.label', label: 'دکمهٔ تخفیف‌ها', type: 'text' },
    { key: 'discounts.href', label: 'لینک تخفیف‌ها', type: 'link' },
    { key: 'cartLabel', label: 'متن سبد خرید', type: 'text' },
    { key: 'cartHref', label: 'لینک سبد خرید', type: 'link' },
    { key: 'wishlistHref', label: 'لینک علاقه‌مندی‌ها', type: 'link' },
    { key: 'compareHref', label: 'لینک مقایسه', type: 'link' },
    { key: 'accountHref', label: 'لینک ورود / حساب', type: 'link' },
    {
      key: 'notices',
      label: 'اعلان‌ها',
      type: 'list',
      itemLabel: 'اعلان',
      maxItems: 6,
      fields: [
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'text', label: 'متن', type: 'text' },
        { key: 'time', label: 'زمان', type: 'text' },
        { key: 'href', label: 'لینک', type: 'link' },
      ],
    },
  ],
  defaults: {
    logo: '',
    brand: 'موبایل‌مارکت',
    phone: '۰۲۱-۳۴۲۹۷۴۵',
    socials: [
      { icon: 'instagram', label: 'اینستاگرام', href: 'https://instagram.com/' },
      { icon: 'telegram', label: 'تلگرام', href: 'https://t.me/' },
      { icon: 'whatsapp', label: 'واتساپ', href: 'https://wa.me/' },
    ],
    searchPlaceholder: 'جستجوی محصولات',
    categoriesLabel: 'دسته بندی محصولات',
    links: [
      { label: 'صفحه اصلی', href: '/' },
      { label: 'برندها', href: '/shop', dropdown: 'brands' },
      { label: 'گوشی موبایل', href: '/shop/mobile' },
      { label: 'لوازم جانبی', href: '/shop/accessories' },
      { label: 'تبلت', href: '/shop/tablet' },
      { label: 'ساعت هوشمند', href: '/shop/smartwatch' },
      { label: 'هدفون', href: '/shop/headphones' },
    ],
    discounts: { label: 'تخفیف ها', href: '/shop?sort=discount' },
    cartLabel: 'سبد خرید',
    cartHref: '/cart',
    wishlistHref: '/wishlist',
    compareHref: '/compare',
    accountHref: '/login',
    notices: [
      { title: 'تخفیف ویژهٔ آیفون ۱۶', text: 'تا پایان هفته با ۸٪ تخفیف و ارسال رایگان', time: '۳۹ دقیقه پیش', href: '/product/iphone-16' },
      { title: 'ردمی نوت ۱۴ دوباره موجود شد', text: 'رنگ سفید یخی با گارانتی ۱۸ ماهه', time: '۲ ساعت پیش', href: '/product/redmi-note-14-5g' },
      { title: 'راهنمای خرید گوشی میان‌رده', text: 'مقاله‌ی تازهٔ مجله را بخوانید', time: 'دیروز', href: '/blog/mid-range-phone-buying-guide' },
    ],
  },
})
