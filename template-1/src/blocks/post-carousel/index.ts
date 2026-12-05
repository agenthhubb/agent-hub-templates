import { defineBlock } from '@templates/core'
import PostCarousel from './PostCarousel.vue'

export interface PostCarouselProps {
  title: string
  limit: number
  viewAll: { label: string; href: string }
  /** article pages live at `${basePath}/:slug` */
  basePath: string
}

export default defineBlock<PostCarouselProps>({
  type: 'post-carousel',
  label: 'مجله / بلاگ',
  description: 'اسلایدر آخرین نوشته‌ها با تصویر، عنوان و تاریخ.',
  category: 'content',
  component: PostCarousel,
  settings: { surface: 'tint' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'limit', label: 'تعداد نوشته‌ها', type: 'number', min: 1, max: 12 },
    { key: 'viewAll.label', label: 'متن «مشاهده همه»', type: 'text' },
    { key: 'viewAll.href', label: 'لینک «مشاهده همه»', type: 'link' },
    { key: 'basePath', label: 'مسیر صفحهٔ مقاله', type: 'link', help: 'مثلاً /blog' },
  ],
  defaults: { title: '**مجله** آی شاپ', limit: 8, viewAll: { label: 'مشاهده همه', href: '/blog' }, basePath: '/blog' },
})
