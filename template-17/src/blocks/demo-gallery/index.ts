import { defineBlock } from '@templates/core'
import { demos } from '@/content/demos'
import DemoGallery from './DemoGallery.vue'

export interface DemoItem { title: string; kind: string; design: string; image: string; href: string }
export interface DemoGalleryProps {
  kicker: string
  title: string
  text: string
  allLabel: string
  kinds: Array<{ label: string; icon: string }>
  items: DemoItem[]
}

export default defineBlock<DemoGalleryProps>({
  type: 'demo-gallery',
  label: 'گالری سایت‌های آماده',
  description: 'کارت‌هایی که سایت داخلشان زیر نشانگر (یا در موبایل، وسط صفحه) تا پایین ورق می‌خورد؛ با فیلتر دسته.',
  category: 'media',
  component: DemoGallery,
  settings: { spacing: 'lg' },
  fields: [
    { key: 'kicker', label: 'سرخط', type: 'text' },
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'text', label: 'توضیح', type: 'textarea' },
    { key: 'allLabel', label: 'فیلتر «همه»', type: 'text' },
    { key: 'kinds', label: 'دسته‌ها', type: 'list', itemLabel: 'دسته', maxItems: 5, fields: [{ key: 'label', label: 'نام', type: 'text' }, { key: 'icon', label: 'آیکون', type: 'icon' }] },
    {
      key: 'items', label: 'سایت‌ها', type: 'list', itemLabel: 'سایت',
      fields: [
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'kind', label: 'دسته', type: 'text', help: 'همان نام دسته' },
        { key: 'design', label: 'طرح آماده', type: 'select', options: demos.map((d) => ({ label: d.title, value: d.slug })) },
        { key: 'image', label: 'عکس بلند صفحه', type: 'image', help: 'اگر باشد، جای طرح آماده را می‌گیرد' },
        { key: 'href', label: 'لینک', type: 'link', help: 'خالی = پیش‌نمایش همین طرح' },
      ],
    },
  ],
  defaults: {
    kicker: 'پیش‌نمایش زنده',
    title: 'شانزده سایت، هرکدام برای یک کار',
    text: 'هر کارت یک سایت کامل است که تا پایین ورق می‌خورد. دسته را انتخاب کنید و یکی را باز کنید تا در اندازهٔ واقعی و روی موبایل ببینید.',
    allLabel: 'همه',
    kinds: [{ label: 'شخصی', icon: 'account' }, { label: 'شرکتی', icon: 'building' }, { label: 'فروشگاهی', icon: 'bag' }],
    items: demos.map((d) => ({ title: d.title, kind: d.kind, design: d.slug, image: '', href: '' })),
  },
})
