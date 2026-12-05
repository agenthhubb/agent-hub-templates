import { defineBlock } from '@templates/core'
import SiteHeader from './SiteHeader.vue'

export interface NavLink {
  label: string
  href: string
}

export interface SiteHeaderProps {
  logo: string
  logoTone: 'ink' | 'original'
  brand: string
  links: NavLink[]
  login: NavLink
  showSearch: boolean
  showCart: boolean
  cartHref: string
  searchPlaceholder: string
}

export default defineBlock<SiteHeaderProps>({
  type: 'site-header',
  label: 'سربرگ فروشگاه',
  description: 'لوگو، منوی نقطه‌ای، جستجو، سبد خرید و دکمهٔ ورود؛ در موبایل منوی کشویی.',
  category: 'header',
  slots: ['header'],
  component: SiteHeader,
  settings: { spacing: 'none' },
  fields: [
    { key: 'logo', label: 'لوگو', type: 'image' },
    { key: 'logoTone', label: 'رنگ لوگو', type: 'select', options: [{ label: 'هم‌رنگ متن (تک‌رنگ)', value: 'ink' }, { label: 'رنگ اصلی فایل', value: 'original' }] },
    { key: 'brand', label: 'نام فروشگاه', type: 'text', help: 'متن جایگزین لوگو' },
    {
      key: 'links',
      label: 'منو',
      type: 'list',
      itemLabel: 'لینک',
      maxItems: 9,
      fields: [
        { key: 'label', label: 'عنوان', type: 'text' },
        { key: 'href', label: 'آدرس', type: 'link' },
      ],
    },
    { key: 'login.label', label: 'متن دکمهٔ ورود', type: 'text' },
    { key: 'login.href', label: 'لینک ورود', type: 'link' },
    { key: 'showSearch', label: 'نمایش جستجو', type: 'boolean' },
    { key: 'showCart', label: 'نمایش سبد خرید', type: 'boolean' },
    { key: 'cartHref', label: 'لینک سبد خرید', type: 'link' },
    { key: 'searchPlaceholder', label: 'متن راهنمای جستجو', type: 'text' },
  ],
  defaults: {
    logo: '/media/brand/logo.svg',
    logoTone: 'ink',
    brand: 'آی شاپ',
    links: [
      { label: 'خانه', href: '/' },
      { label: 'نوبت بینایی سنجی', href: '/eye-exam' },
      { label: 'لنز چشم', href: '/shop/contact-lenses' },
      { label: 'عینک آفتابی', href: '/shop/sunglasses' },
      { label: 'عینک طبی', href: '/shop/eyeglasses' },
      { label: 'عدسی عینک', href: '/shop/lenses' },
      { label: 'اکسسوری و لوازم جانبی', href: '/shop/accessories' },
    ],
    login: { label: 'ورود / ثبت نام', href: '/login' },
    showSearch: true,
    showCart: true,
    cartHref: '/cart',
    searchPlaceholder: 'جستجوی عینک، لنز، برند…',
  },
})
