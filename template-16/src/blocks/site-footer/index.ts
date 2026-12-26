import { defineBlock } from '@templates/core'
import { countries } from '@/content/countries'
import SiteFooter from './SiteFooter.vue'

export interface SiteFooterProps {
  brand: string
  logo: string
  title: string
  about: string
  links: Array<{ group: string; title: string; flag: string; href: string }>
  socials: Array<{ network: string; href: string }>
  sealLabel: string
  sealHref: string
  copyright: string
  legal: Array<{ label: string; href: string }>
}

const dest = 'uk germany france italy canada netherlands hungary turkey'.split(' ').map((s) => countries.find((c) => c.slug === s)!)
const link = (group: string, title: string, href: string) => ({ group, title, flag: '', href })

export default defineBlock<SiteFooterProps>({
  type: 'site-footer',
  label: 'پاورقی سایت',
  description: 'معرفی کوتاه، ستون کشورها و لینک‌ها، نقشهٔ جهان، شبکه‌های اجتماعی و نشان مجوزها.',
  category: 'footer',
  slots: ['footer'],
  component: SiteFooter,
  settings: { spacing: 'none' },
  fields: [
    { key: 'brand', label: 'نام برند', type: 'text' },
    { key: 'logo', label: 'لوگو', type: 'image' },
    { key: 'title', label: 'عنوان', type: 'text' },
    { key: 'about', label: 'معرفی', type: 'textarea' },
    { key: 'links', label: 'لینک‌ها', type: 'list', itemLabel: 'لینک', fields: [{ key: 'group', label: 'ستون', type: 'text' }, { key: 'title', label: 'عنوان', type: 'text' }, { key: 'flag', label: 'کد پرچم', type: 'text' }, { key: 'href', label: 'لینک', type: 'link' }] },
    { key: 'socials', label: 'شبکه‌های اجتماعی', type: 'list', itemLabel: 'شبکه', fields: [{ key: 'network', label: 'شبکه', type: 'select', options: ['instagram', 'telegram', 'linkedin', 'x', 'youtube'].map((v) => ({ label: v, value: v })) }, { key: 'href', label: 'لینک', type: 'link' }] },
    { key: 'sealLabel', label: 'متن نشان مجوز', type: 'text' },
    { key: 'sealHref', label: 'لینک مجوزها', type: 'link' },
    { key: 'copyright', label: 'حق نشر', type: 'text' },
    { key: 'legal', label: 'لینک‌های پایین', type: 'list', itemLabel: 'لینک', fields: [{ key: 'label', label: 'عنوان', type: 'text' }, { key: 'href', label: 'لینک', type: 'link' }] },
  ],
  defaults: {
    brand: 'گذر',
    logo: '',
    title: 'گذر؛ همراه پروندهٔ مهاجرت شما',
    about: 'گذر از سال ۱۳۹۴ پرونده‌های تحصیلی، کاری و سرمایه‌گذاری را از انتخاب کشور تا روز پرواز پیش می‌برد. هر پرونده یک مشاور ثابت دارد که از روز اول تا آخر جواب تلفن شما را می‌دهد.',
    links: [
      ...dest.map((c) => ({ group: 'کشورها', title: `مهاجرت به ${c.name}`, flag: c.flag, href: `/countries/${c.slug}` })),
      link('خدمات', 'مهاجرت تحصیلی', '/offers?kind=تحصیل'), link('خدمات', 'مهاجرت کاری', '/offers?kind=کار'), link('خدمات', 'سرمایه‌گذاری', '/offers?kind=سرمایه‌گذاری'), link('خدمات', 'ارزیابی اولیه', '/assessment'), link('خدمات', 'رزرو وقت مشاوره', '/reservation'),
      link('گذر', 'دربارهٔ ما', '/about'), link('گذر', 'پرونده‌های موفق', '/cases'), link('گذر', 'مجله', '/mag'), link('گذر', 'تماس با ما', '/contact'),
    ],
    socials: ['instagram', 'telegram', 'linkedin', 'youtube'].map((network) => ({ network, href: '#' })),
    sealLabel: 'مشاهدهٔ مجوزها',
    sealHref: '/about#licences',
    copyright: '© ۱۴۰۵ گذر. متن‌ها و عددهای این صفحه نمونه‌اند.',
    legal: [{ label: 'تماس با ما', href: '/contact' }, { label: 'قوانین و حریم خصوصی', href: '/terms' }],
  },
})
