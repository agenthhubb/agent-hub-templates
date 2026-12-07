import { defineBlock } from '@templates/core'
import PostShowcase from './PostShowcase.vue'

export interface PostShowcaseProps {
  title: string
  viewMore: { label: string; href: string }
  basePath: string
}

export default defineBlock<PostShowcaseProps>({
  type: 'post-showcase',
  label: 'وبلاگ',
  description: 'تازه‌ترین مقاله در کارت بزرگ با تاریخ نارنجی، کنار دو مقالهٔ بعدی با برچسب و زمان مطالعه.',
  category: 'content',
  component: PostShowcase,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'textarea', help: 'خط دوم (پس از Enter) کم‌رنگ‌تر نمایش داده می‌شود' },
    { key: 'viewMore.label', label: 'متن «مشاهده همه»', type: 'text', help: 'خالی = بدون لینک' },
    { key: 'viewMore.href', label: 'لینک «مشاهده همه»', type: 'link' },
    { key: 'basePath', label: 'مسیر صفحهٔ مقاله', type: 'link' },
  ],
  defaults: {
    title: 'بـلاگ\nکاج‌تک',
    viewMore: { label: 'مشاهده همه', href: '/blog' },
    basePath: '/blog',
  },
})
