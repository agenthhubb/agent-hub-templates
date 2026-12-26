import { defineBlock } from '@templates/core'
import { photo } from '@/content/photos'
import CasesHero from './CasesHero.vue'

export interface CasesHeroProps { title: string; text: string; stats: Array<{ icon: string; value: string; label: string }>; images: Array<{ image: string }> }

export default defineBlock<CasesHeroProps>({
  type: 'cases-hero',
  label: 'سرآغاز پرونده‌ها',
  description: 'تیتر با عبارت پررنگ، سه عدد و سه عکس کنار هم.',
  category: 'hero',
  component: CasesHero,
  settings: { spacing: 'lg' },
  fields: [
    { key: 'title', label: 'تیتر', type: 'richtext', help: 'عبارت **ستاره‌دار** روی زمینهٔ طلایی می‌آید' },
    { key: 'text', label: 'متن', type: 'textarea' },
    { key: 'stats', label: 'عددها', type: 'list', itemLabel: 'عدد', maxItems: 4, fields: [{ key: 'icon', label: 'آیکون', type: 'icon' }, { key: 'value', label: 'عدد', type: 'text' }, { key: 'label', label: 'برچسب', type: 'text' }] },
    { key: 'images', label: 'عکس‌ها', type: 'list', itemLabel: 'عکس', maxItems: 3, fields: [{ key: 'image', label: 'عکس', type: 'image' }] },
  ],
  defaults: {
    title: 'پرونده‌هایی که **به ویزا رسیدند**',
    text: 'در هر کارت می‌بینید متقاضی با چه شرایطی شروع کرده و به کجا رسیده است. نام و مدارک با اجازهٔ خودشان و پس از پوشاندن اطلاعات شخصی آمده.',
    stats: [{ icon: 'globe', value: '۲۰', label: 'کشور مقصد' }, { icon: 'file-check', value: '۱٬۸۴۰', label: 'پروندهٔ بسته‌شده' }, { icon: 'hourglass', value: '۶٫۲', label: 'ماه، میانگین پرونده' }],
    images: [{ image: photo('1541339907198-e08756dedf3f', 500, 700) }, { image: photo('1505761671935-60b3a7427bad', 500, 420) }, { image: photo('1541343672885-9be56236302a', 500, 420) }],
  },
})
