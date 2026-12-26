import { defineBlock } from '@templates/core'
import type { Scene } from '@/components/media/StoryPlayer.vue'
import { photo, photos } from '@/content/photos'
import { sceneFields, story } from '@/content/story'
import HeroVideo from './HeroVideo.vue'

export interface HeroVideoProps { title: string; text: string; buttonLabel: string; buttonHref: string; image: string; imageAlt: string; video: string; playLabel: string; scenes: Scene[] }

export default defineBlock<HeroVideoProps>({
  type: 'hero-video',
  label: 'سرآغاز با ویدئو',
  description: 'تیتر، متن و دکمه کنار یک عکس با دکمهٔ پخش. اگر ویدئو ندهید، داستان تصویری پخش می‌شود.',
  category: 'hero',
  component: HeroVideo,
  settings: { spacing: 'lg' },
  fields: [
    { key: 'title', label: 'تیتر', type: 'richtext' },
    { key: 'text', label: 'متن', type: 'textarea' },
    { key: 'buttonLabel', label: 'متن دکمه', type: 'text' },
    { key: 'buttonHref', label: 'لینک دکمه', type: 'link' },
    { key: 'image', label: 'عکس', type: 'image' },
    { key: 'imageAlt', label: 'توضیح عکس', type: 'text' },
    { key: 'video', label: 'فایل ویدئو', type: 'link', help: 'نشانی mp4؛ خالی = داستان تصویری' },
    { key: 'playLabel', label: 'نام دکمهٔ پخش', type: 'text' },
    { key: 'scenes', label: 'داستان تصویری', type: 'list', itemLabel: 'صحنه', maxItems: 8, fields: sceneFields },
  ],
  defaults: {
    title: 'از اولین سؤال تا روز پرواز، یک نفر کنار پروندهٔ شماست',
    text: 'مهاجرت با ده‌ها فرم، تاریخ و مدرک همراه است. ما کشور و مسیر مناسب را با شما انتخاب می‌کنیم، پرونده را می‌سازیم و تا رسیدن ویزا پیگیر آن می‌مانیم.',
    buttonLabel: 'از کجا شروع کنم؟',
    buttonHref: '/assessment',
    image: photo(photos.departures, 1100, 800),
    imageAlt: 'مسافری روبه‌روی تابلوی پروازهای فرودگاه',
    video: '',
    playLabel: 'مسیر پرونده در یک دقیقه',
    scenes: story,
  },
})
