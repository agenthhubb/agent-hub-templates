import { defineBlock } from '@templates/core'
import ArticleView from './ArticleView.vue'

export interface ArticleViewProps { relatedTitle: string; copyLabel: string }

export default defineBlock<ArticleViewProps>({
  type: 'article-view',
  label: 'متن مقاله',
  description: 'یک مقاله با تصویر، متن و مقاله‌های دیگر. مقاله از نشانی صفحه خوانده می‌شود.',
  category: 'content',
  component: ArticleView,
  settings: { spacing: 'md' },
  fields: [{ key: 'relatedTitle', label: 'عنوان مقاله‌های دیگر', type: 'text' }, { key: 'copyLabel', label: 'دکمهٔ کپی لینک', type: 'text' }],
  defaults: { relatedTitle: 'بعدی را بخوانید', copyLabel: 'کپی لینک مقاله' },
})
