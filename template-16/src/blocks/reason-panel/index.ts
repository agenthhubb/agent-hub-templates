import { defineBlock } from '@templates/core'
import type { Scene } from '@/components/media/StoryPlayer.vue'
import { photo, photos } from '@/content/photos'
import { sceneFields, story } from '@/content/story'
import ReasonPanel from './ReasonPanel.vue'

export interface ReasonPanelProps { title: string; items: Array<{ icon: string; title: string; text: string }>; image: string; video: string; playLabel: string; scenes: Scene[] }

export default defineBlock<ReasonPanelProps>({
  type: 'reason-panel',
  label: 'چرا ما',
  description: 'سه دلیل کنار یک عکس با دکمهٔ پخش.',
  category: 'content',
  component: ReasonPanel,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'items', label: 'دلیل‌ها', type: 'list', itemLabel: 'دلیل', maxItems: 5, fields: [{ key: 'icon', label: 'آیکون', type: 'icon' }, { key: 'title', label: 'عنوان', type: 'text' }, { key: 'text', label: 'متن', type: 'textarea' }] },
    { key: 'image', label: 'عکس', type: 'image' },
    { key: 'video', label: 'فایل ویدئو', type: 'link', help: 'نشانی mp4؛ خالی = داستان تصویری' },
    { key: 'playLabel', label: 'نام دکمهٔ پخش', type: 'text' },
    { key: 'scenes', label: 'داستان تصویری', type: 'list', itemLabel: 'صحنه', maxItems: 8, fields: sceneFields },
  ],
  defaults: {
    title: 'چرا پرونده‌ها در **گذر** گم نمی‌شوند',
    items: [
      { icon: 'user-check', title: 'یک مشاور ثابت', text: 'کسی که جلسهٔ اول را با شما دارد، تا روز ویزا جواب تلفن شما را می‌دهد.' },
      { icon: 'calendar', title: 'برنامهٔ تاریخ‌دار', text: 'هر مدرک یک مهلت دارد و سه روز پیش از آن خبرتان می‌کنیم.' },
      { icon: 'message', title: 'جواب صریح', text: 'اگر کشوری به شرایط شما نخورد، پیش از قرارداد می‌گوییم.' },
    ],
    image: photo(photos.officeGlass, 1000, 760),
    video: '',
    playLabel: 'یک پرونده از اول تا آخر',
    scenes: story,
  },
})
