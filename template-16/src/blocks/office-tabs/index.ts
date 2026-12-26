import { defineBlock } from '@templates/core'
import OfficeTabs from './OfficeTabs.vue'

export interface OfficeTabsProps { title: string; mapLabel: string; items: Array<{ group: string; city: string; address: string; phone: string; map: string }> }

export default defineBlock<OfficeTabsProps>({
  type: 'office-tabs',
  label: 'دفترها',
  description: 'دفترهای داخل و خارج در دو زبانه، روی نقشهٔ جهان.',
  category: 'content',
  component: OfficeTabs,
  settings: { spacing: 'md' },
  fields: [{ key: 'title', label: 'عنوان', type: 'richtext' }, { key: 'mapLabel', label: 'دکمهٔ نقشه', type: 'text' }, { key: 'items', label: 'دفترها', type: 'list', itemLabel: 'دفتر', fields: [{ key: 'group', label: 'زبانه', type: 'text' }, { key: 'city', label: 'شهر', type: 'text' }, { key: 'address', label: 'نشانی', type: 'textarea' }, { key: 'phone', label: 'تلفن', type: 'text' }, { key: 'map', label: 'لینک نقشه', type: 'link', help: 'خالی = بدون دکمهٔ نقشه' }] }],
  defaults: {
    title: 'دفترهای ما',
    mapLabel: 'روی نقشه',
    items: [
      { group: 'ایران', city: 'تهران', address: 'خیابان نمونه، پلاک ۱۶، طبقهٔ سوم', phone: '۰۲۱-۰۰۰۰ ۰۰۰۰', map: 'https://www.openstreetmap.org/#map=12/35.7000/51.4000' },
      { group: 'ایران', city: 'اصفهان', address: 'خیابان نمونه، کوی چهارم، پلاک ۲۰', phone: '۰۳۱-۰۰۰۰ ۰۰۰۰', map: 'https://www.openstreetmap.org/#map=12/32.6500/51.6700' },
      { group: 'خارج از کشور', city: 'هامبورگ', address: 'خیابان نمونه ۱۲، طبقهٔ دوم. فقط با وقت قبلی', phone: '+49 000 000000', map: 'https://www.openstreetmap.org/#map=12/53.5500/9.9900' },
    ],
  },
})
