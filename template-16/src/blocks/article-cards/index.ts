import { defineBlock } from '@templates/core'
import ArticleCards from './ArticleCards.vue'

export interface ArticleCardsProps { title: string; pageTitle: boolean; limit: number; excerpt: boolean; filters: boolean; stepLabel: string; moreLabel: string; moreHref: string }

export default defineBlock<ArticleCardsProps>({
  type: 'article-cards',
  label: 'مقاله‌ها',
  description: 'کارت مقاله‌های مجله؛ با برچسب‌ها و دکمهٔ «بیشتر» برای صفحهٔ مجله.',
  category: 'content',
  component: ArticleCards,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'pageTitle', label: 'عنوان اصلی صفحه است', type: 'boolean' },
    { key: 'limit', label: 'تعداد در شروع', type: 'number', min: 1, max: 30 },
    { key: 'excerpt', label: 'نمایش خلاصه', type: 'boolean' },
    { key: 'filters', label: 'نمایش برچسب‌ها', type: 'boolean' },
    { key: 'stepLabel', label: 'دکمهٔ «بیشتر»', type: 'text', help: 'خالی = ندارد' },
    { key: 'moreLabel', label: 'دکمهٔ صفحهٔ مجله', type: 'text' },
    { key: 'moreHref', label: 'لینک دکمه', type: 'link' },
  ],
  defaults: { title: 'تازه‌های مجله', pageTitle: false, limit: 3, excerpt: false, filters: false, stepLabel: '', moreLabel: 'همهٔ مقاله‌ها', moreHref: '/mag' },
})
