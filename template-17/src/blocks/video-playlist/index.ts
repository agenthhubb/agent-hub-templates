import { defineBlock } from '@templates/core'
import { scenes } from '@/components/scenes'
import VideoPlaylist from './VideoPlaylist.vue'

export interface VideoItem { title: string; video: string; scene: string }
export interface VideoPlaylistProps { kicker: string; title: string; text: string; listTitle: string; items: VideoItem[] }

export default defineBlock<VideoPlaylistProps>({
  type: 'video-playlist',
  label: 'فهرست پخش ویدئو',
  description: 'پخش‌کننده کنار فهرست ویدئوها. تا وقتی ویدئو نگذاشته‌اید، انیمیشن همان امکان پخش می‌شود.',
  category: 'media',
  component: VideoPlaylist,
  settings: { spacing: 'lg' },
  fields: [
    { key: 'kicker', label: 'سرخط', type: 'text' },
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'text', label: 'توضیح', type: 'textarea' },
    { key: 'listTitle', label: 'عنوان فهرست', type: 'text' },
    {
      key: 'items', label: 'ویدئوها', type: 'list', itemLabel: 'ویدئو', maxItems: 30,
      fields: [
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'video', label: 'لینک ویدئو', type: 'link', help: 'فایل mp4 یا لینک آپارات و یوتیوب' },
        { key: 'scene', label: 'انیمیشن جایگزین', type: 'select', options: Object.entries(scenes).map(([value, s]) => ({ label: s.label, value })) },
      ],
    },
  ],
  defaults: {
    kicker: 'ویدئو',
    title: 'هر امکان را در چند ثانیه ببینید',
    text: 'ده نمایش کوتاه از کارهایی که مشتری و مدیر فروشگاه هر روز انجام می‌دهند. از فهرست کنار پخش‌کننده یکی را انتخاب کنید.',
    listTitle: 'فهرست پخش',
    items: [
      { title: 'جست‌وجوی زنده', video: '', scene: 'search' },
      { title: 'ورود با شمارهٔ موبایل', video: '', scene: 'login' },
      { title: 'منوی بزرگ چندستونی', video: '', scene: 'menu' },
      { title: 'استوری فروشگاه', video: '', scene: 'story' },
      { title: 'تیکت و پشتیبانی', video: '', scene: 'ticket' },
      { title: 'چاپ فاکتور و برچسب پستی', video: '', scene: 'invoice' },
      { title: 'پیگیری سفارش', video: '', scene: 'track' },
      { title: 'انتخاب رنگ و اندازه', video: '', scene: 'option' },
      { title: 'مقایسهٔ محصول', video: '', scene: 'compare' },
      { title: 'فیلتر محصول', video: '', scene: 'filter' },
    ],
  },
})
