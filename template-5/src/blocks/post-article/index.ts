import { defineBlock } from '@templates/core'
import PostArticle from './PostArticle.vue'

export interface PostArticleProps {
  blogLabel: string
  blogHref: string
  showSidebar: boolean
  latestTitle: string
  promo: { title: string; text: string; label: string; href: string }
}

export default defineBlock<PostArticleProps>({
  type: 'post-article',
  label: 'متن مقاله',
  description: 'مقالهٔ کامل از آدرس /blog/:slug با تصویر، متن، اشتراک‌گذاری و ستون کناری.',
  category: 'content',
  component: PostArticle,
  settings: { spacing: 'sm' },
  fields: [
    { key: 'blogLabel', label: 'نام مجله در مسیر', type: 'text' },
    { key: 'blogHref', label: 'لینک مجله', type: 'link' },
    { key: 'showSidebar', label: 'ستون کناری', type: 'boolean' },
    { key: 'latestTitle', label: 'عنوان «آخرین مطالب»', type: 'text' },
    { key: 'promo.title', label: 'عنوان کارت تبلیغ', type: 'richtext' },
    { key: 'promo.text', label: 'متن کارت تبلیغ', type: 'textarea' },
    { key: 'promo.label', label: 'دکمهٔ کارت تبلیغ', type: 'text' },
    { key: 'promo.href', label: 'لینک کارت تبلیغ', type: 'link' },
  ],
  defaults: {
    blogLabel: 'مجله اینترنتی',
    blogHref: '/blog',
    showSidebar: true,
    latestTitle: 'آخرین مقاله‌ها',
    promo: { title: 'پیشنهاد **شگفت‌انگیز**', text: 'محصولات مراقبت پوست و مو، مکمل‌ها و آرایشی با تخفیف ویژه؛ تا پایان موجودی.', label: 'مشاهدهٔ تخفیف‌ها', href: '/shop?off=1&sort=discount' },
  },
})
