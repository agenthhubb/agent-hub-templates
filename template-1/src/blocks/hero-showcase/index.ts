import { defineBlock } from '@templates/core'
import HeroShowcase from './HeroShowcase.vue'

export interface HeroShowcaseProps {
  titleTop: string
  /** second line, underlined with the hand-drawn swoosh */
  titleBottom: string
  image: string
  imageAlt: string
  promo: { title: string; subtitle: string; image: string; href: string }
  stats: Array<{ value: string; label: string }>
  avatars: string[]
  text: string
}

export default defineBlock<HeroShowcaseProps>({
  type: 'hero-showcase',
  label: 'هیرو با کارت تبلیغ',
  description: 'پنل زرد L شکل: تیتر و تصویر، کارت تبلیغ، آمار و متن معرفی.',
  category: 'hero',
  component: HeroShowcase,
  settings: { spacing: 'sm' },
  fields: [
    { key: 'titleTop', label: 'تیتر — خط اول', type: 'text', help: 'برای کشیدگی حروف از «ـ» استفاده کنید' },
    { key: 'titleBottom', label: 'تیتر — خط دوم', type: 'text' },
    { key: 'image', label: 'تصویر اصلی', type: 'image', help: 'PNG/SVG بدون پس‌زمینه، حدود ۷۰۰×۸۰۰' },
    { key: 'imageAlt', label: 'متن جایگزین تصویر', type: 'text' },
    { key: 'promo.title', label: 'کارت تبلیغ — عنوان', type: 'text' },
    { key: 'promo.subtitle', label: 'کارت تبلیغ — زیرعنوان', type: 'text' },
    { key: 'promo.image', label: 'کارت تبلیغ — تصویر', type: 'image' },
    { key: 'promo.href', label: 'کارت تبلیغ — لینک', type: 'link' },
    {
      key: 'stats',
      label: 'آمار',
      type: 'list',
      itemLabel: 'آمار',
      maxItems: 2,
      fields: [
        { key: 'value', label: 'عدد', type: 'text', placeholder: '+۴۰۰' },
        { key: 'label', label: 'توضیح', type: 'text' },
      ],
    },
    { key: 'avatars', label: 'آواتارها', type: 'list', itemLabel: 'تصویر', maxItems: 4, fields: [{ key: '', label: 'تصویر', type: 'image' }] },
    { key: 'text', label: 'متن معرفی', type: 'textarea' },
  ],
  defaults: {
    titleTop: 'از چـــشـــمانـــت',
    titleBottom: 'مــراقبت کن!',
    image: '/media/hero/person.svg',
    imageAlt: 'مردی با کلاه قرمز و عینک آفتابی سفید',
    promo: {
      title: 'عینک آفتابی',
      subtitle: 'متناسب با هر سلیقه ای',
      image: '/media/hero/promo.svg',
      href: '/shop/sunglasses',
    },
    stats: [
      { value: '+۴۰۰', label: 'کاربر فعال' },
      { value: '+۱۲.۳', label: 'هزار خرید موفق از سایت' },
    ],
    avatars: ['/media/avatars/a1.svg', '/media/avatars/a2.svg', '/media/avatars/a3.svg'],
    text: 'لورم ایپسوم متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد. کتابهای زیادی در شصت و سه درصد گذشته، حال و آینده شناخت فراوان جامعه است.',
  },
})
