import { defineBlock } from '@templates/core'
import PostShowcase from './PostShowcase.vue'

export interface PostShowcaseProps {
  title: string
  viewMore: { label: string; href: string }
  readLabel: string
  basePath: string
}

export default defineBlock<PostShowcaseProps>({
  type: 'post-showcase',
  label: 'وبلاگ',
  description: 'تازه‌ترین مقاله در کارت بزرگ و دو مقالهٔ بعدی در کارت‌های افقی، با تاریخ و «ادامه مطلب».',
  category: 'content',
  component: PostShowcase,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'textarea' },
    { key: 'viewMore.label', label: 'متن «مشاهده همه»', type: 'text' },
    { key: 'viewMore.href', label: 'لینک «مشاهده همه»', type: 'link' },
    { key: 'readLabel', label: 'متن «ادامه مطلب»', type: 'text' },
    { key: 'basePath', label: 'مسیر صفحهٔ مقاله', type: 'link' },
  ],
  defaults: {
    title: 'وبـلاگ',
    viewMore: { label: 'مشاهده همه', href: '/blog' },
    readLabel: 'ادامه مطلب',
    basePath: '/blog',
  },
})
