import { defineBlock, type CollectionQuery } from '@templates/core'
import HeroShowcase from './HeroShowcase.vue'

export interface HeroSlide {
  title: string
  /** one selling point per line */
  bullets: string
  image: string
  /** Latin words set along the edge of the circle */
  watermark: string
  cta: { label: string; href: string }
  /** product the heart button saves to the wishlist (optional) */
  productId: string
}

export interface HeroShowcaseProps {
  slides: HeroSlide[]
  /** seconds between slides; 0 = no autoplay */
  autoplay: number
  /** products of the side card (pager under it) */
  spotlight: CollectionQuery
  buyLabel: string
  newLabel: string
}

export default defineBlock<HeroShowcaseProps>({
  type: 'hero-showcase',
  label: 'اسلایدر نعنایی و کارت محصول',
  description: 'بنر نعنایی با دایرهٔ محصول، نوشتهٔ لاتین روی لبهٔ دایره و فلش‌های داخل فرورفتگی دو طرف؛ کنار آن کارت محصول ویژه با دکمهٔ خرید و صفحه‌شمار.',
  category: 'hero',
  component: HeroShowcase,
  settings: { spacing: 'md' },
  fields: [
    {
      key: 'slides',
      label: 'اسلایدها',
      type: 'list',
      itemLabel: 'اسلاید',
      maxItems: 6,
      fields: [
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'bullets', label: 'ویژگی‌ها (هر خط یک مورد)', type: 'textarea' },
        { key: 'image', label: 'تصویر محصول', type: 'image', help: 'تصویر بدون پس‌زمینه، روی دایره قرار می‌گیرد' },
        { key: 'watermark', label: 'نوشتهٔ لبهٔ دایره', type: 'text', help: 'کوتاه و لاتین، مثل Collagen + Glycerin' },
        { key: 'cta.label', label: 'متن دکمه', type: 'text' },
        { key: 'cta.href', label: 'لینک دکمه', type: 'link' },
        { key: 'productId', label: 'شناسهٔ محصول (برای قلب)', type: 'text' },
      ],
    },
    { key: 'autoplay', label: 'پخش خودکار (ثانیه)', type: 'number', min: 0, max: 20, help: '۰ = خاموش' },
    { key: 'spotlight', label: 'محصولات کارت کناری', type: 'collection' },
    { key: 'buyLabel', label: 'متن دکمهٔ خرید', type: 'text' },
    { key: 'newLabel', label: 'برچسب محصول جدید', type: 'text' },
  ],
  defaults: {
    slides: [
      {
        title: 'روغن ماساژ آنتی‌سلولیت',
        bullets: 'درمان کننده سلولیت و سفت کننده پوست\nمناسب انواع پوست و پوست‌های حساس\nحاوی کلاژن و گلیسیرین',
        image: '/media/hero/massage-oil.svg',
        watermark: 'Collagen + Glycerin',
        cta: { label: 'مشاهده محصول', href: '/product/anti-cellulite-massage-oil' },
        productId: 'p13',
      },
      {
        title: 'سرم روشن‌کننده ویتامین C',
        bullets: 'کم‌رنگ شدن لک‌های آفتاب و جوش\nآنتی‌اکسیدان قوی در برابر آلودگی\nبافت سبک با جذب سریع',
        image: '/media/hero/vitamin-c-serum.svg',
        watermark: 'Vitamin C + Ferulic',
        cta: { label: 'مشاهده محصول', href: '/product/vitamin-c-serum' },
        productId: 'p6',
      },
      {
        title: 'ضدآفتاب رنگی SPF50',
        bullets: 'محافظت گسترده در برابر UVA و UVB\nپوشش سبک و رنگ طبیعی\nبدون سفیدک و چربی',
        image: '/media/hero/sunscreen.svg',
        watermark: 'SPF 50 + Tinted',
        cta: { label: 'مشاهده محصول', href: '/product/tinted-sunscreen-spf50' },
        productId: 'p9',
      },
    ],
    autoplay: 7,
    spotlight: { source: 'ids', value: 'p14,p6,p31', limit: 5 },
    buyLabel: 'خرید',
    newLabel: 'جدید',
  },
})
