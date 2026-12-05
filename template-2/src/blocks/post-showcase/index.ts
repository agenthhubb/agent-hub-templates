import { defineBlock } from '@templates/core'
import PostShowcase from './PostShowcase.vue'

export interface PostShowcaseProps {
  title: string
  text: string
  viewMore: { label: string; href: string }
  readLabel: string
  basePath: string
}

export default defineBlock<PostShowcaseProps>({
  type: 'post-showcase',
  label: 'جدیدترین مقالات',
  description: 'تازه‌ترین مقاله در کارت بزرگ و دو مقالهٔ بعدی در کارت‌های افقی.',
  category: 'content',
  component: PostShowcase,
  settings: { surface: 'tint' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'text' },
    { key: 'text', label: 'متن زیر عنوان', type: 'textarea' },
    { key: 'viewMore.label', label: 'متن «مشاهده بیشتر»', type: 'text' },
    { key: 'viewMore.href', label: 'لینک «مشاهده بیشتر»', type: 'link' },
    { key: 'readLabel', label: 'متن دکمهٔ مطالعه', type: 'text' },
    { key: 'basePath', label: 'مسیر صفحهٔ مقاله', type: 'link' },
  ],
  defaults: {
    title: 'جدیدترین مقالات',
    text: 'راهنمای خرید، مقایسه و ترفندهای نگهداری گوشی و گجت‌ها؛ هر هفته با مقاله‌های تازه.',
    viewMore: { label: 'مشاهده مقالات بیشتر', href: '/blog' },
    readLabel: 'مطالعه کنید',
    basePath: '/blog',
  },
})
