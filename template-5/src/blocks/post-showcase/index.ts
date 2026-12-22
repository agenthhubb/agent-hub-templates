import { defineBlock } from '@templates/core'
import PostShowcase from './PostShowcase.vue'

export interface PostShowcaseProps {
  title: string
  viewMore: { label: string; href: string }
  basePath: string
  limit: number
}

export default defineBlock<PostShowcaseProps>({
  type: 'post-showcase',
  label: 'مجله اینترنتی',
  description: 'پنل خاکستری با عنوان دوبخشی، فلش‌ها و «مشاهده همه»؛ کارت‌های سفید مقاله با تصویر، خلاصه و برچسب موضوع.',
  category: 'content',
  component: PostShowcase,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext', help: 'کلمهٔ سبز را بین ** ** بنویسید' },
    { key: 'viewMore.label', label: 'متن «مشاهده همه»', type: 'text', help: 'خالی = بدون لینک' },
    { key: 'viewMore.href', label: 'لینک «مشاهده همه»', type: 'link' },
    { key: 'basePath', label: 'مسیر صفحهٔ مقاله', type: 'link' },
    { key: 'limit', label: 'تعداد مقاله', type: 'number', min: 2, max: 12 },
  ],
  defaults: {
    title: 'مجله **اینترنتی**',
    viewMore: { label: 'مشاهده همه', href: '/blog' },
    basePath: '/blog',
    limit: 8,
  },
})
