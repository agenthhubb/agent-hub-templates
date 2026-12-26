import { defineBlock } from '@templates/core'
import { menuItems, menuTabs, type MenuItem, type MenuTab } from '@/content/menu'
import SiteHeader from './SiteHeader.vue'

export interface SiteHeaderProps {
  brand: string
  tagline: string
  logo: string
  menuLabel: string
  tabs: MenuTab[]
  items: MenuItem[]
  links: Array<{ label: string; href: string }>
  searchPlaceholder: string
  loginLabel: string
  loginHref: string
  ctaLabel: string
  ctaHref: string
}

export default defineBlock<SiteHeaderProps>({
  type: 'site-header',
  label: 'سربرگ سایت',
  description: 'منوی بزرگ با ستون زبانه‌ها، جست‌وجوی تمام‌صفحه و دکمهٔ رزرو. در موبایل منوی تمام‌صفحه دارد.',
  category: 'header',
  slots: ['header'],
  component: SiteHeader,
  settings: { spacing: 'none' },
  fields: [
    { key: 'brand', label: 'نام برند', type: 'text' },
    { key: 'tagline', label: 'زیر نام برند', type: 'text' },
    { key: 'logo', label: 'لوگو', type: 'image', help: 'خالی = نشان پیش‌فرض' },
    { key: 'menuLabel', label: 'عنوان منوی بزرگ', type: 'text' },
    { key: 'tabs', label: 'زبانه‌های منو', type: 'list', itemLabel: 'زبانه', maxItems: 8, fields: [{ key: 'title', label: 'عنوان', type: 'text' }, { key: 'icon', label: 'آیکون', type: 'icon' }] },
    {
      key: 'items', label: 'لینک‌های منو', type: 'list', itemLabel: 'لینک',
      fields: [
        { key: 'tab', label: 'زبانه', type: 'text', help: 'همان عنوان زبانه' },
        { key: 'group', label: 'ستون', type: 'text', help: 'لینک‌های هم‌نام زیر یک ستون می‌آیند' },
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'flag', label: 'کد پرچم', type: 'text', help: 'مثل de یا fr؛ اختیاری' },
        { key: 'href', label: 'لینک', type: 'link' },
      ],
    },
    { key: 'links', label: 'لینک‌های ساده', type: 'list', itemLabel: 'لینک', fields: [{ key: 'label', label: 'عنوان', type: 'text' }, { key: 'href', label: 'لینک', type: 'link' }] },
    { key: 'searchPlaceholder', label: 'متن کادر جست‌وجو', type: 'text' },
    { key: 'loginLabel', label: 'دکمهٔ ورود', type: 'text' },
    { key: 'loginHref', label: 'لینک ورود', type: 'link' },
    { key: 'ctaLabel', label: 'دکمهٔ اصلی', type: 'text' },
    { key: 'ctaHref', label: 'لینک دکمهٔ اصلی', type: 'link' },
  ],
  defaults: {
    brand: 'گذر',
    tagline: 'مشاورهٔ مهاجرت',
    logo: '',
    menuLabel: 'شروع مهاجرت',
    tabs: menuTabs,
    items: menuItems,
    links: [
      { label: 'کشورها', href: '/countries' },
      { label: 'فرصت‌ها', href: '/offers' },
      { label: 'پرونده‌های موفق', href: '/cases' },
      { label: 'مجله', href: '/mag' },
      { label: 'دربارهٔ ما', href: '/about' },
    ],
    searchPlaceholder: 'نام کشور، نوع ویزا یا موضوع…',
    loginLabel: 'ورود | ثبت‌نام',
    loginHref: '/login',
    ctaLabel: 'رزرو وقت مشاوره',
    ctaHref: '/reservation',
  },
})
