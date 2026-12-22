import { defineBlock } from '@templates/core'
import PostGrid from './PostGrid.vue'

export interface PostGridProps {
  title: string
  /** large card for the newest post */
  featureFirst: boolean
  showTags: boolean
  pageSize: number
  loadMoreLabel: string
  basePath: string
}

export default defineBlock<PostGridProps>({
  type: 'post-grid',
  label: 'فهرست مقالات',
  description: 'همهٔ نوشته‌های مجله با فیلتر برچسب، نوشتهٔ ویژه و دکمهٔ «بیشتر».',
  category: 'content',
  component: PostGrid,
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'featureFirst', label: 'نمایش ویژهٔ تازه‌ترین نوشته', type: 'boolean' },
    { key: 'showTags', label: 'فیلتر برچسب‌ها', type: 'boolean' },
    { key: 'pageSize', label: 'تعداد در هر بار', type: 'number', min: 3, max: 24 },
    { key: 'loadMoreLabel', label: 'متن دکمهٔ بیشتر', type: 'text' },
    { key: 'basePath', label: 'مسیر صفحهٔ مقاله', type: 'link' },
  ],
  defaults: { title: 'مجله **اینترنتی**', featureFirst: true, showTags: true, pageSize: 6, loadMoreLabel: 'مقاله‌های بیشتر', basePath: '/blog' },
})
