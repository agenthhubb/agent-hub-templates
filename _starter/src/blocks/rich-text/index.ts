import { defineBlock } from '@templates/core'
import RichTextBlock from './RichTextBlock.vue'

export interface RichTextBlockProps {
  title: string
  paragraphs: string[]
}

export default defineBlock<RichTextBlockProps>({
  type: 'rich-text',
  label: 'متن',
  category: 'content',
  component: RichTextBlock,
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'paragraphs', label: 'پاراگراف‌ها', type: 'list', itemLabel: 'پاراگراف', fields: [{ key: '', label: 'متن', type: 'textarea' }] },
  ],
  defaults: {
    title: '**درباره** ما',
    paragraphs: ['لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.'],
  },
})
